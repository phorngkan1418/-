/* =========================================================
   សំបុកអាហារ (FOODORDER) — FOOD CATEGORIES & MENU PRODUCT DATA
   ========================================================= */

const FOOD_CATEGORIES = [
  { id: 'all', name: 'All' },
  { id: 'burgers', name: 'Burgers' },
  { id: 'pizza', name: 'Pizza' },
  { id: 'rice', name: 'Rice' },
  { id: 'chicken', name: 'Chicken' },
  { id: 'noodles', name: 'Noodles' },
  { id: 'drinks', name: 'Drinks' },
  { id: 'coffee', name: 'Coffee' }
];

const FOOD_ITEMS = [
  // ==================== BURGERS (8 MORE) ====================
  {
    id: 15,
    name: 'Classic American Cheeseburger',
    category: 'Burgers',
    price: 6.50,
    rating: 4.7,
    badge: 'Classic',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
    description: 'Juicy grilled beef patty topped with melted cheddar, lettuce, tomato, onions, and classic burger sauce.',
    ingredients: ['Beef Patty', 'Cheddar Cheese', 'Lettuce', 'Tomato', 'Onions', 'Burger Sauce', 'Sesame Bun']
  },
  {
    id: 16,
    name: 'Burgers',
    category: 'Burgers',
    price: 8.90,
    rating: 4.8,
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=80',
    description: 'Grilled beef patty with crispy bacon, smoked cheddar, caramelized onions, and rich BBQ sauce.',
    ingredients: ['Beef Patty', 'Crispy Bacon', 'Smoked Cheddar', 'Onions', 'BBQ Sauce', 'Brioche Bun']
  },
  {
    id: 17,
    name: 'Mushroom Swiss Burger',
    category: 'Burgers',
    price: 8.25,
    rating: 4.6,
    badge: 'Chef Special',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=700&q=80',
    description: 'Tender beef patty topped with buttery sautéed mushrooms, melted Swiss cheese, and creamy garlic sauce.',
    ingredients: ['Beef Patty', 'Swiss Cheese', 'Mushrooms', 'Garlic Sauce', 'Lettuce', 'Brioche Bun']
  },
  {
    id: 18,
    name: 'Crispy Fish Fillet Burger',
    category: 'Burgers',
    price: 6.90,
    rating: 4.5,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=80',
    description: 'Golden crispy fish fillet with fresh lettuce, creamy tartar sauce, and melted cheese.',
    ingredients: ['Fish Fillet', 'Tartar Sauce', 'Lettuce', 'Cheddar Cheese', 'Sesame Bun']
  },
  {
    id: 19,
    name: 'Double Cheese Monster Burger',
    category: 'Burgers',
    price: 9.50,
    rating: 4.9,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=700&q=80',
    description: 'Two juicy beef patties stacked with double cheddar, fresh lettuce, tomato, and special creamy sauce.',
    ingredients: ['Double Beef Patty', 'Double Cheddar', 'Lettuce', 'Tomato', 'Special Sauce', 'Burger Bun']
  },
  {
    id: 20,
    name: 'Teriyaki Chicken Burger',
    category: 'Burgers',
    price: 7.20,
    rating: 4.7,
    badge: 'Sweet & Savory',
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=80',
    description: 'Grilled chicken breast glazed with Japanese teriyaki sauce, topped with crunchy lettuce and sesame mayo.',
    ingredients: ['Chicken Breast', 'Teriyaki Sauce', 'Lettuce', 'Sesame Mayo', 'Tomato', 'Burger Bun']
  },
  {
    id: 21,
    name: 'Avocado Garden Burger',
    category: 'Burgers',
    price: 7.80,
    rating: 4.6,
    badge: 'Fresh',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=700&q=80',
    description: 'A fresh vegetarian burger with creamy avocado, grilled vegetables, lettuce, tomato, and herb dressing.',
    ingredients: ['Vegetable Patty', 'Fresh Avocado', 'Lettuce', 'Tomato', 'Grilled Zucchini', 'Herb Dressing']
  },
  {
    id: 22,
    name: 'Cajun Chicken Burger',
    category: 'Burgers',
    price: 7.50,
    rating: 4.8,
    badge: 'Spicy',
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=80',
    description: 'Juicy Cajun-seasoned chicken breast with pepper jack cheese, fresh lettuce, and spicy mayonnaise.',
    ingredients: ['Chicken Breast', 'Cajun Seasoning', 'Pepper Jack Cheese', 'Lettuce', 'Spicy Mayo', 'Brioche Bun']
  },

  // ==================== PIZZA (8 MORE) ====================
  {
    id: 23,
    name: 'Margherita Classic Pizza',
    category: 'Pizza',
    price: 9.50,
    rating: 4.8,
    badge: 'Classic',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80',
    description: 'Traditional Italian pizza topped with fresh mozzarella, tomato sauce, fragrant basil, and olive oil.',
    ingredients: ['Pizza Dough', 'Tomato Sauce', 'Mozzarella', 'Fresh Basil', 'Olive Oil']
  },
  {
    id: 24,
    name: 'BBQ Chicken Pizza',
    category: 'Pizza',
    price: 11.50,
    rating: 4.7,
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80',
    description: 'Smoky BBQ sauce topped with grilled chicken, red onions, mozzarella, and fresh cilantro.',
    ingredients: ['Pizza Dough', 'BBQ Sauce', 'Grilled Chicken', 'Red Onions', 'Mozzarella', 'Cilantro']
  },
  {
    id: 25,
    name: 'Hawaiian Paradise Pizza',
    category: 'Pizza',
    price: 10.50,
    rating: 4.5,
    badge: 'Sweet & Savory',
    image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=80',
    description: 'A tropical combination of pineapple, smoked ham, mozzarella, and rich tomato sauce.',
    ingredients: ['Pizza Dough', 'Pineapple', 'Smoked Ham', 'Mozzarella', 'Tomato Sauce']
  },
  {
    id: 26,
    name: 'Four Cheese Delight Pizza',
    category: 'Pizza',
    price: 12.50,
    rating: 4.9,
    badge: 'Cheese Lover',
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=80',
    description: 'A rich combination of mozzarella, parmesan, cheddar, and gorgonzola on a crispy golden crust.',
    ingredients: ['Pizza Dough', 'Mozzarella', 'Parmesan', 'Cheddar', 'Gorgonzola', 'Cream Sauce']
  },
  {
    id: 27,
    name: 'Vegetarian Garden Pizza',
    category: 'Pizza',
    price: 10.00,
    rating: 4.6,
    badge: 'Vegetarian',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80',
    description: 'Fresh seasonal vegetables with mushrooms, bell peppers, olives, onions, and mozzarella cheese.',
    ingredients: ['Pizza Dough', 'Mushrooms', 'Bell Peppers', 'Black Olives', 'Onions', 'Mozzarella']
  },
  {
    id: 28,
    name: 'Spicy Mexican Pizza',
    category: 'Pizza',
    price: 12.00,
    rating: 4.7,
    badge: 'Spicy',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=700&q=80',
    description: 'A bold pizza loaded with seasoned beef, jalapeños, red peppers, corn, and spicy tomato sauce.',
    ingredients: ['Pizza Dough', 'Seasoned Beef', 'Jalapenos', 'Red Peppers', 'Sweet Corn', 'Mozzarella']
  },
  {
    id: 29,
    name: 'Seafood Supreme Pizza',
    category: 'Pizza',
    price: 14.50,
    rating: 4.8,
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=700&q=80',
    description: 'Premium seafood pizza topped with shrimp, squid, crab sticks, mozzarella, and garlic cream sauce.',
    ingredients: ['Pizza Dough', 'Shrimp', 'Squid', 'Crab Sticks', 'Mozzarella', 'Garlic Cream']
  },
  {
    id: 30,
    name: 'Chicken Pesto Pizza',
    category: 'Pizza',
    price: 12.80,
    rating: 4.7,
    badge: 'Chef Special',
    image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=80',
    description: 'Grilled chicken and fresh mozzarella layered over aromatic basil pesto with cherry tomatoes.',
    ingredients: ['Pizza Dough', 'Grilled Chicken', 'Basil Pesto', 'Mozzarella', 'Cherry Tomatoes']
  },

  // ==================== RICE (8 MORE) ====================
  {
    id: 31,
    name: 'Thai Basil Chicken Rice',
    category: 'Rice',
    price: 6.80,
    rating: 4.8,
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80',
    description: 'Thai-style stir-fried minced chicken with fragrant holy basil, garlic, chili, and steamed jasmine rice.',
    ingredients: ['Minced Chicken', 'Jasmine Rice', 'Holy Basil', 'Garlic', 'Fresh Chili', 'Fried Egg']
  },
  {
    id: 32,
    name: 'Japanese Chicken Teriyaki Rice',
    category: 'Rice',
    price: 7.50,
    rating: 4.7,
    badge: 'Japanese Style',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80',
    description: 'Grilled chicken glazed with sweet Japanese teriyaki sauce served with steamed rice and fresh vegetables.',
    ingredients: ['Chicken Thigh', 'Steamed Rice', 'Teriyaki Sauce', 'Broccoli', 'Carrots', 'Sesame Seeds']
  },
  {
    id: 33,
    name: 'Shrimp Fried Rice',
    category: 'Rice',
    price: 7.90,
    rating: 4.8,
    badge: 'Seafood',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80',
    description: 'Wok-fried jasmine rice with fresh shrimp, scrambled eggs, carrots, peas, and spring onions.',
    ingredients: ['Jasmine Rice', 'Fresh Shrimp', 'Eggs', 'Carrots', 'Green Peas', 'Spring Onions']
  },
  {
    id: 34,
    name: 'Thai Pineapple Fried Rice',
    category: 'Rice',
    price: 7.20,
    rating: 4.7,
    badge: 'Tropical',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80',
    description: 'Golden fried rice with sweet pineapple, cashews, raisins, vegetables, and aromatic curry seasoning.',
    ingredients: ['Jasmine Rice', 'Pineapple', 'Cashews', 'Raisins', 'Carrots', 'Curry Powder']
  },
  {
    id: 35,
    name: 'Crispy Pork Belly Rice',
    category: 'Rice',
    price: 7.80,
    rating: 4.9,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=700&q=80',
    description: 'Crispy roasted pork belly served over fragrant rice with cucumber, pickled vegetables, and savory sauce.',
    ingredients: ['Crispy Pork Belly', 'Steamed Rice', 'Cucumber', 'Pickled Vegetables', 'Soy Sauce']
  },
  {
    id: 36,
    name: 'Korean Beef Bulgogi Rice',
    category: 'Rice',
    price: 8.50,
    rating: 4.8,
    badge: 'Korean Style',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=700&q=80',
    description: 'Thinly sliced beef marinated in sweet soy, garlic, sesame oil, and served with steamed rice.',
    ingredients: ['Sliced Beef', 'Steamed Rice', 'Soy Sauce', 'Garlic', 'Sesame Oil', 'Spring Onions']
  },
  {
    id: 37,
    name: 'Coconut Curry Chicken Rice',
    category: 'Rice',
    price: 7.50,
    rating: 4.7,
    badge: 'Creamy',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=80',
    description: 'Tender chicken simmered in aromatic coconut curry sauce served with fluffy steamed jasmine rice.',
    ingredients: ['Chicken', 'Jasmine Rice', 'Coconut Milk', 'Red Curry Paste', 'Potatoes', 'Carrots']
  },
  {
    id: 38,
    name: 'Cambodian Chicken Bai Sach Moan',
    category: 'Rice',
    price: 6.50,
    rating: 4.9,
    badge: 'Local Favorite',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80',
    description: 'Cambodian-style grilled marinated chicken served with steamed rice, pickled vegetables, and a light dipping sauce.',
    ingredients: ['Grilled Chicken', 'Steamed Rice', 'Garlic', 'Soy Sauce', 'Pickled Carrots', 'Cucumber']
  },

  // ==================== CHICKEN (8 MORE) ====================
  {
    id: 39,
    name: 'Classic Crispy Fried Chicken',
    category: 'Chicken',
    price: 6.90,
    rating: 4.8,
    badge: 'Classic',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80',
    description: 'Golden fried chicken pieces coated in a seasoned crispy crust, served with creamy dipping sauce.',
    ingredients: ['Chicken Pieces', 'Flour', 'Paprika', 'Garlic Powder', 'Black Pepper', 'Dipping Sauce']
  },
  {
    id: 40,
    name: 'Lemon Herb Grilled Chicken',
    category: 'Chicken',
    price: 8.50,
    rating: 4.7,
    badge: 'Healthy Choice',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=80',
    description: 'Tender grilled chicken breast marinated with fresh lemon, garlic, olive oil, and aromatic herbs.',
    ingredients: ['Chicken Breast', 'Fresh Lemon', 'Garlic', 'Olive Oil', 'Rosemary', 'Thyme']
  },
  {
    id: 41,
    name: 'Buffalo Chicken Wings',
    category: 'Chicken',
    price: 7.80,
    rating: 4.8,
    badge: 'Spicy',
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=700&q=80',
    description: 'Crispy chicken wings tossed in tangy buffalo hot sauce and served with creamy ranch dressing.',
    ingredients: ['Chicken Wings', 'Buffalo Sauce', 'Butter', 'Garlic', 'Ranch Dressing', 'Celery']
  },
  {
    id: 42,
    name: 'Creamy Garlic Parmesan Chicken',
    category: 'Chicken',
    price: 9.20,
    rating: 4.9,
    badge: 'Chef Special',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=80',
    description: 'Pan-seared chicken breast served in a rich parmesan garlic cream sauce with fresh parsley.',
    ingredients: ['Chicken Breast', 'Parmesan', 'Heavy Cream', 'Garlic', 'Butter', 'Parsley']
  },
  {
    id: 43,
    name: 'Sweet Chili Chicken Bites',
    category: 'Chicken',
    price: 6.80,
    rating: 4.6,
    badge: 'Sweet & Spicy',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80',
    description: 'Bite-sized crispy chicken pieces coated in sweet chili glaze and sprinkled with sesame seeds.',
    ingredients: ['Chicken Breast', 'Sweet Chili Sauce', 'Corn Flour', 'Sesame Seeds', 'Spring Onions']
  },
  {
    id: 44,
    name: 'Chicken Katsu with Curry',
    category: 'Chicken',
    price: 8.20,
    rating: 4.8,
    badge: 'Japanese Style',
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=700&q=80',
    description: 'Japanese-style crispy panko chicken cutlet served with rich mild curry sauce and steamed rice.',
    ingredients: ['Chicken Breast', 'Panko Breadcrumbs', 'Japanese Curry', 'Steamed Rice', 'Egg']
  },
  {
    id: 45,
    name: 'Coconut Lemongrass Chicken',
    category: 'Chicken',
    price: 7.90,
    rating: 4.7,
    badge: 'Asian Fusion',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=80',
    description: 'Tender chicken simmered in fragrant coconut milk with fresh lemongrass, ginger, and lime leaves.',
    ingredients: ['Chicken Thigh', 'Coconut Milk', 'Lemongrass', 'Ginger', 'Kaffir Lime Leaves']
  },
  {
    id: 46,
    name: 'Crispy Chicken Tenders',
    category: 'Chicken',
    price: 6.50,
    rating: 4.6,
    badge: 'Family Favorite',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80',
    description: 'Golden chicken strips coated in seasoned breadcrumbs and served with honey mustard dipping sauce.',
    ingredients: ['Chicken Breast', 'Breadcrumbs', 'Egg', 'Flour', 'Honey Mustard', 'Black Pepper']
  },

  // ==================== NOODLES (7 MORE) ====================
  {
    id: 47,
    name: 'Pad Thai Shrimp Noodles',
    category: 'Noodles',
    price: 8.50,
    rating: 4.9,
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=700&q=80',
    description: 'Thai rice noodles stir-fried with juicy shrimp, eggs, crushed peanuts, bean sprouts, and tamarind sauce.',
    ingredients: ['Rice Noodles', 'Shrimp', 'Eggs', 'Crushed Peanuts', 'Bean Sprouts', 'Tamarind Sauce']
  },
  {
    id: 48,
    name: 'Creamy Seafood Alfredo Pasta',
    category: 'Noodles',
    price: 9.50,
    rating: 4.8,
    badge: 'Creamy',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=700&q=80',
    description: 'Fettuccine pasta tossed in creamy parmesan Alfredo sauce with shrimp, squid, and fresh parsley.',
    ingredients: ['Fettuccine', 'Shrimp', 'Squid', 'Parmesan', 'Heavy Cream', 'Garlic']
  },
  {
    id: 49,
    name: 'Spicy Korean Kimchi Noodles',
    category: 'Noodles',
    price: 7.20,
    rating: 4.7,
    badge: 'Spicy',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80',
    description: 'Chewy noodles tossed with fermented kimchi, Korean chili paste, sesame oil, and spring onions.',
    ingredients: ['Korean Noodles', 'Kimchi', 'Gochujang', 'Sesame Oil', 'Spring Onions', 'Egg']
  },
  {
    id: 50,
    name: 'Chicken Yakisoba Noodles',
    category: 'Noodles',
    price: 7.80,
    rating: 4.8,
    badge: 'Japanese Style',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80',
    description: 'Japanese stir-fried noodles with tender chicken, cabbage, carrots, and savory yakisoba sauce.',
    ingredients: ['Yakisoba Noodles', 'Chicken', 'Cabbage', 'Carrots', 'Yakisoba Sauce', 'Sesame Seeds']
  },
  {
    id: 51,
    name: 'Beef Pho Noodle Soup',
    category: 'Noodles',
    price: 8.00,
    rating: 4.9,
    badge: 'Comfort Food',
    image: 'https://images.unsplash.com/photo-1631709497146-a239ef373cf1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    description: 'Vietnamese rice noodle soup in aromatic beef broth with thin beef slices, fresh herbs, and lime.',
    ingredients: ['Rice Noodles', 'Beef Slices', 'Beef Broth', 'Bean Sprouts', 'Thai Basil', 'Lime']
  },
  {
    id: 52,
    name: 'Singapore Laksa Noodles',
    category: 'Noodles',
    price: 8.90,
    rating: 4.8,
    badge: 'Rich & Spicy',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80',
    description: 'Rice noodles in a fragrant coconut curry broth with shrimp, tofu puffs, and fresh herbs.',
    ingredients: ['Rice Noodles', 'Coconut Milk', 'Shrimp', 'Tofu Puffs', 'Laksa Paste', 'Fresh Herbs']
  },
  {
    id: 53,
    name: 'Garlic Butter Mushroom Pasta',
    category: 'Noodles',
    price: 7.50,
    rating: 4.7,
    badge: 'Vegetarian',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80',
    description: 'Al dente spaghetti tossed with sautéed mushrooms, garlic butter, parmesan, and fresh parsley.',
    ingredients: ['Spaghetti', 'Mushrooms', 'Garlic', 'Butter', 'Parmesan', 'Parsley']
  },

  // ==================== DRINKS (7 MORE) ====================
  {
    id: 54,
    name: 'Classic Iced Americano',
    category: 'Drinks',
    price: 2.25,
    rating: 4.8,
    badge: 'Coffee Favorite',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=80',
    description: 'A bold double shot of freshly brewed espresso diluted with chilled water and served over ice.',
    ingredients: ['Espresso', 'Filtered Water', 'Ice Cubes']
  },
  {
    id: 55,
    name: 'Caramel Macchiato',
    category: 'Drinks',
    price: 3.75,
    rating: 4.9,
    badge: 'Sweet Treat',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80',
    description: 'Rich espresso layered with steamed milk, vanilla syrup, and a beautiful caramel drizzle.',
    ingredients: ['Espresso', 'Fresh Milk', 'Vanilla Syrup', 'Caramel Sauce', 'Ice']
  },
  {
    id: 56,
    name: 'Fresh Mango Smoothie',
    category: 'Drinks',
    price: 3.25,
    rating: 4.8,
    badge: 'Tropical',
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=700&q=80',
    description: 'A refreshing blend of ripe mango, creamy yogurt, fresh milk, and a touch of honey.',
    ingredients: ['Fresh Mango', 'Yogurt', 'Fresh Milk', 'Honey', 'Ice']
  },
  {
    id: 57,
    name: 'Strawberry Milkshake',
    category: 'Drinks',
    price: 3.50,
    rating: 4.7,
    badge: 'Creamy',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=80',
    description: 'A thick and creamy milkshake blended with fresh strawberries, vanilla ice cream, and cold milk.',
    ingredients: ['Fresh Strawberries', 'Vanilla Ice Cream', 'Fresh Milk', 'Sugar']
  },
  {
    id: 58,
    name: 'Fresh Lime Mint Cooler',
    category: 'Drinks',
    price: 2.50,
    rating: 4.8,
    badge: 'Refreshing',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80',
    description: 'Fresh lime juice mixed with mint leaves, sparkling water, and a little cane syrup.',
    ingredients: ['Fresh Lime', 'Mint Leaves', 'Sparkling Water', 'Cane Syrup', 'Ice']
  },
  {
    id: 59,
    name: 'Matcha Green Tea Latte',
    category: 'Drinks',
    price: 3.80,
    rating: 4.9,
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=700&q=80',
    description: 'Premium Japanese matcha whisked with fresh milk and lightly sweetened for a smooth earthy flavor.',
    ingredients: ['Japanese Matcha', 'Fresh Milk', 'Vanilla Syrup', 'Ice']
  },
  {
    id: 60,
    name: 'Watermelon Fresh Juice',
    category: 'Drinks',
    price: 2.75,
    rating: 4.8,
    badge: 'Fresh',
    image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&w=700&q=80',
    description: 'Freshly blended sweet watermelon juice served chilled with a squeeze of lime.',
    ingredients: ['Fresh Watermelon', 'Lime Juice', 'Ice Cubes', 'Mint']
  },
   {
    id: 61,
    name: 'Iced Americano',
    category: 'Coffee',
    price: 2.50,
    rating: 4.8,
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c',
    description: 'Rich espresso mixed with cold water and ice.',
  },
  {
    id: 62,
    name: 'Caramel Macchiato',
    category: 'Coffee',
    price: 3.75,
    rating: 4.9,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735',
    description: 'Espresso, steamed milk, and sweet caramel.',
  },
  {
    id: 63,
    name: 'Iced Vanilla Latte',
    category: 'Coffee',
    price: 3.50,
    rating: 4.7,
    badge: '',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735',
    description: 'Smooth espresso with milk, vanilla, and ice.',
  },
  {
    id: 64,
    name: 'Classic Cappuccino',
    category: 'Coffee',
    price: 3.25,
    rating: 4.8,
    badge: 'Classic',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213',
    description: 'Espresso topped with steamed milk and foam.',
  },
  {
    id: 65,
    name: 'Chocolate Mocha',
    category: 'Coffee',
    price: 3.80,
    rating: 4.9,
    badge: '',
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f',
    description: 'Espresso blended with chocolate and milk.',
  },
  {
    id: 66,
    name: 'Vietnamese Iced Coffee',
    category: 'Coffee',
    price: 2.75,
    rating: 4.9,
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c',
    description: 'Strong Vietnamese coffee with sweet condensed milk.',
  },
  {
    id: 67,
    name: 'Brown Sugar Latte',
    category: 'Coffee',
    price: 3.80,
    rating: 4.7,
    badge: '',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735',
    description: 'Creamy latte sweetened with brown sugar syrup.',
  },
  {
    id: 68,
    name: 'Flat White',
    category: 'Coffee',
    price: 3.25,
    rating: 4.8,
    badge: '',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348',
    description: 'Espresso with silky microfoam milk.',
  },
  {
    id: 69,
    name: 'Spanish Latte',
    category: 'Coffee',
    price: 3.75,
    rating: 4.8,
    badge: 'Recommended',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735',
    description: 'Espresso mixed with milk and condensed milk.',
  },
  {
    id: 70,
    name: 'Classic Cold Brew',
    category: 'Coffee',
    price: 3.00,
    rating: 4.6,
    badge: '',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c',
    description: 'Slow-steeped coffee served chilled over ice.',
  },
];

// The order server uses the same menu and prices as the browser.
if (typeof module !== 'undefined') {
  module.exports = FOOD_ITEMS;
}
