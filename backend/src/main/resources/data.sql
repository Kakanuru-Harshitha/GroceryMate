-- Only insert if table is empty (avoid duplicates on restart)
INSERT IGNORE INTO grocery_items (name, category, description, is_custom) VALUES

-- Fruits
('Apple', 'Fruits', 'Fresh red or green apples', false),
('Banana', 'Fruits', 'Ripe yellow bananas', false),
('Mango', 'Fruits', 'Sweet seasonal mangoes', false),
('Papaya', 'Fruits', 'Ripe papaya', false),
('Grapes', 'Fruits', 'Green or black grapes', false),
('Orange', 'Fruits', 'Juicy oranges', false),
('Watermelon', 'Fruits', 'Fresh watermelon', false),
('Pomegranate', 'Fruits', 'Fresh pomegranate (Anaar)', false),
('Guava', 'Fruits', 'Fresh guava (Amrood)', false),
('Lemon', 'Fruits', 'Fresh lemons (Nimbu)', false),

-- Vegetables
('Tomato', 'Vegetables', 'Fresh red tomatoes', false),
('Onion', 'Vegetables', 'Red or white onions', false),
('Potato', 'Vegetables', 'Fresh potatoes (Aloo)', false),
('Beans', 'Vegetables', 'French beans or flat beans', false),
('Carrot', 'Vegetables', 'Fresh carrots (Gajar)', false),
('Cauliflower', 'Vegetables', 'Fresh cauliflower (Gobi)', false),
('Broccoli', 'Vegetables', 'Fresh broccoli', false),
('Spinach', 'Vegetables', 'Fresh spinach leaves (Palak)', false),
('Capsicum', 'Vegetables', 'Green or colored bell peppers', false),
('Cabbage', 'Vegetables', 'Fresh cabbage (Patta Gobi)', false),
('Okra', 'Vegetables', 'Fresh okra (Bhindi)', false),
('Eggplant', 'Vegetables', 'Fresh eggplant (Baingan)', false),
('Bitter Gourd', 'Vegetables', 'Fresh bitter gourd (Karela)', false),
('Coriander', 'Vegetables', 'Fresh coriander leaves (Dhaniya)', false),
('Green Chilli', 'Vegetables', 'Fresh green chillies', false),
('Ginger', 'Vegetables', 'Fresh ginger (Adrak)', false),
('Garlic', 'Vegetables', 'Fresh garlic (Lahsun)', false),

-- Dairy
('Milk', 'Dairy', 'Fresh cow or buffalo milk', false),
('Curd', 'Dairy', 'Fresh curd / yogurt (Dahi)', false),
('Paneer', 'Dairy', 'Fresh cottage cheese (Paneer)', false),
('Butter', 'Dairy', 'Salted or unsalted butter (Makhan)', false),
('Ghee', 'Dairy', 'Pure desi ghee', false),
('Cheese', 'Dairy', 'Processed or mozzarella cheese', false),

-- Grains & Pulses
('Rice', 'Grains & Pulses', 'Basmati or regular rice (Chawal)', false),
('Wheat Flour', 'Grains & Pulses', 'Whole wheat flour (Atta)', false),
('Toor Dal', 'Grains & Pulses', 'Split pigeon pea (Arhar Dal)', false),
('Moong Dal', 'Grains & Pulses', 'Split green gram dal', false),
('Chana Dal', 'Grains & Pulses', 'Split Bengal gram dal', false),
('Poha', 'Grains & Pulses', 'Flattened rice (Poha)', false),
('Semolina', 'Grains & Pulses', 'Semolina (Suji / Rava)', false),
('Besan', 'Grains & Pulses', 'Gram flour (Besan)', false),

-- Proteins
('Eggs', 'Proteins', 'Fresh eggs (dozen)', false),
('Chicken', 'Proteins', 'Fresh chicken', false),
('Mutton', 'Proteins', 'Fresh goat meat (Mutton)', false),
('Fish', 'Proteins', 'Fresh fish', false),

-- Spices
('Turmeric', 'Spices', 'Turmeric powder (Haldi)', false),
('Red Chilli Powder', 'Spices', 'Red chilli powder (Lal Mirch)', false),
('Cumin', 'Spices', 'Cumin seeds or powder (Jeera)', false),
('Coriander Powder', 'Spices', 'Ground coriander (Dhaniya powder)', false),
('Garam Masala', 'Spices', 'Blended spice mix (Garam Masala)', false),
('Mustard Seeds', 'Spices', 'Black mustard seeds (Rai)', false),
('Salt', 'Spices', 'Table salt or rock salt', false),
('Black Pepper', 'Spices', 'Black peppercorns (Kali Mirch)', false),

-- Oils & Condiments
('Cooking Oil', 'Oils & Condiments', 'Sunflower, groundnut, or refined oil', false),
('Mustard Oil', 'Oils & Condiments', 'Pure mustard oil (Sarson ka Tel)', false),
('Coconut Oil', 'Oils & Condiments', 'Pure coconut oil (Nariyal Tel)', false),
('Vinegar', 'Oils & Condiments', 'White or apple cider vinegar', false),
('Soy Sauce', 'Oils & Condiments', 'Soy sauce for cooking', false),
('Tomato Ketchup', 'Oils & Condiments', 'Tomato ketchup / sauce', false),

-- Snacks & Beverages
('Tea', 'Snacks & Beverages', 'Loose tea or tea bags (Chai Patti)', false),
('Coffee', 'Snacks & Beverages', 'Instant or filter coffee', false),
('Sugar', 'Snacks & Beverages', 'White sugar (Cheeni)', false),
('Biscuits', 'Snacks & Beverages', 'Assorted biscuits / cookies', false),
('Bread', 'Snacks & Beverages', 'White or brown bread', false),
('Namkeen', 'Snacks & Beverages', 'Assorted savory snacks (Namkeen)', false);
