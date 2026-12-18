const { createHash } = require('node:crypto');
const { existsSync } = require('node:fs');
const { readFile } = require('node:fs/promises');
const { createServer } = require('node:http');
const path = require('node:path');
const menu = require('./data.js');

const siteRoot = path.resolve(__dirname, '..');
const envFile = path.join(siteRoot, '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);

const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
const deliveryCents = 150;

// The homepage specials and older sample orders have IDs outside the menu.
const products = new Map(menu.map(item => [item.id, item]));
products.set(1, { name: 'Smoky Double Smash Burger', price: 8.50 });
products.set(3, { name: 'Pepperoni Volcano Pizza', price: 12.00 });
products.set(5, { name: 'Kampot Pepper Chicken Rice', price: 6.50 });
products.set(7, { name: 'Crispy Honey Garlic Wings', price: 7.50 });
products.set(9, { name: 'Wok-Charred Beef Chow Mein', price: 6.90 });
products.set(12, { name: 'Iced Passion Fruit Sparkling Soda', price: 2.75 });

async function telegram(method, body) {
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000)
  });
  const data = await response.json();
  if (!response.ok || !data.ok) {
    throw new Error(`Telegram rejected ${method} (HTTP ${response.status}).`);
  }
  return data.result;
}

async function listChats() {
  const updates = await telegram('getUpdates', {});
  const chats = new Map();
  for (const update of updates) {
    const chat = update.message?.chat;
    if (chat) chats.set(chat.id, chat.title || chat.first_name);
  }
  if (!chats.size) console.log('Send /start to your bot, then run this command again.');
  for (const [id, name] of chats) console.log(`${name}  TELEGRAM_CHAT_ID=${id}`);
}

async function alertRestaurant(text) {
  await telegram('sendMessage', {
    chat_id: chatId,
    text,
    link_preview_options: { is_disabled: true }
  });
}

function field(value, min, max) {
  if (typeof value !== 'string' || value.length > max) throw new Error('Invalid field');
  const text = value.replace(/\s+/g, ' ').trim();
  if (text.length < min) throw new Error('Missing field');
  return text;
}

function money(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

function orderMessage({ orderId, customer, paymentMethod, items, total }) {
  if (typeof orderId !== 'string' || !/^FO-\d{4}-[A-F0-9]{8}$/.test(orderId)) {
    throw new Error('Invalid order ID');
  }
  if (!['Cash on Delivery', 'Simulated QR Payment'].includes(paymentMethod)) {
    throw new Error('Invalid payment method');
  }
  const name = field(customer.fullName, 2, 100);
  const phone = field(customer.phone, 8, 32);
  if (!/^\d{8,15}$/.test(phone.replace(/[\s\-()+]/g, ''))) throw new Error('Invalid phone');
  const pin = customer.pin;
  let destination;
  if (pin != null) {
    if (!Number.isFinite(pin.latitude) || Math.abs(pin.latitude) > 90 ||
        !Number.isFinite(pin.longitude) || Math.abs(pin.longitude) > 180) {
      throw new Error('Invalid delivery pin');
    }
    const label = field(customer.address ?? '', 0, 80);
    const point = `${pin.latitude.toFixed(6)},${pin.longitude.toFixed(6)}`;
    destination = `${label || 'Map pin'}\nhttps://www.google.com/maps/search/?api=1&query=${point}`;
  } else {
    const address = field(customer.address, 5, 300);
    const city = field(customer.city, 1, 100);
    destination = `${address}, ${city}`;
  }
  const notes = field(customer.notes ?? '', 0, 500);

  if (!Array.isArray(items) || !items.length || items.length > products.size) {
    throw new Error('Invalid cart');
  }
  let subtotal = 0;
  const seen = new Set();
  const lines = items.map(({ id, quantity }) => {
    const product = products.get(id);
    if (!product || seen.has(id) || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 9999) {
      throw new Error('Invalid item');
    }
    seen.add(id);
    const amount = Math.round(product.price * 100) * quantity;
    subtotal += amount;
    return `${quantity} × ${product.name || 'Menu item #' + id}  ${money(amount)}`;
  });
  if (typeof total !== 'number' || Math.round(total * 100) !== subtotal + deliveryCents) {
    throw new Error('Cart total changed');
  }

  return [
    `🛎 New order ${orderId} • សំបុកអាហារ`,
    '',
    `Customer: ${name}`,
    `Phone: ${phone}`,
    `Deliver to: ${destination}`,
    ...(notes ? [`Notes: ${notes}`] : []),
    '',
    ...lines,
    '',
    `Subtotal: ${money(subtotal)}`,
    `Delivery: ${money(deliveryCents)}`,
    `Total: ${money(subtotal + deliveryCents)}`,
    `Payment: ${paymentMethod}`
  ].join('\n');
}

// Share in-flight requests and acknowledge retries if the browser missed a response.
const deliveries = new Map();

async function submitOrder(req, res) {
  res.setHeader('Content-Type', 'application/json');
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') {
    return res.writeHead(415).end('{"ok":false}');
  }
  let order;
  let text;
  try {
    let body = '';
    req.setEncoding('utf8');
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 16384) return res.writeHead(413).end('{"ok":false}');
    }
    order = JSON.parse(body);
    text = orderMessage(order);
  } catch {
    return res.writeHead(400).end('{"ok":false}');
  }

  const fingerprint = createHash('sha256').update(text).digest('hex');
  const previous = deliveries.get(order.orderId);
  if (previous && previous.fingerprint !== fingerprint) {
    return res.writeHead(409).end('{"ok":false}');
  }

  const delivery = previous?.delivery ?? alertRestaurant(text);
  if (!previous) deliveries.set(order.orderId, { fingerprint, delivery });

  try {
    await delivery;
    if (!previous) {
      const id = order.orderId;
      setTimeout(() => deliveries.delete(id), 60 * 60 * 1000).unref();
    }
    res.end('{"ok":true}');
  } catch {
    deliveries.delete(order.orderId);
    console.error(`Telegram could not confirm order ${order.orderId}. Check bot settings and connectivity.`);
    res.writeHead(502).end('{"ok":false}');
  }
}

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml'
};

async function serve(req, res) {
  const url = req.url.split('?')[0];
  if (req.method === 'POST' && url === '/api/orders') return submitOrder(req, res);

  // Serve only public site files. Configuration and server code stay private.
  const file = url === '/' ? '/index.html' : url;
  const publicFile = /^\/(?:[a-z-]+\.html|css\/[a-z-]+\.css|assets\/icons\/[a-z-]+\.svg)$/.test(file);
  const browserScript = /^\/js\/(?:cart|checkout|data|food-details|main|menu|orders)\.js$/.test(file);
  if (!['GET', 'HEAD'].includes(req.method) || !(publicFile || browserScript)) {
    return res.writeHead(404).end();
  }
  try {
    let content = await readFile(path.join(siteRoot, file), 'utf8');
    if (file === '/checkout.html') {
      content = content.replace('action=""', 'action="/api/orders"');
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] });
    res.end(content);
  } catch {
    res.writeHead(404).end();
  }
}

if (!token) {
  console.error('Set TELEGRAM_BOT_TOKEN in .env first. See README.md for setup.');
  process.exitCode = 1;
} else if (process.argv.includes('--chats')) {
  listChats().catch(() => {
    console.error('Could not read updates. Check the bot token, connection and webhook settings.');
    process.exitCode = 1;
  });
} else if (!chatId) {
  console.error('Set TELEGRAM_CHAT_ID in .env. Run node js/server.js --chats to find it.');
  process.exitCode = 1;
} else {
  const port = Number(process.env.PORT || 3000);
  createServer(serve).listen(port, () => console.log(`Food orders running at http://localhost:${port}`));
}
