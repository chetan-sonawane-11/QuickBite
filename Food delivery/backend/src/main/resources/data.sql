-- Sample Users (password: password123)
INSERT INTO users (name, email, password, address, role) VALUES 
('John Doe', 'john@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', '123 Main St, New York', 'USER'),
('Jane Smith', 'jane@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', '456 Oak Ave, Los Angeles', 'USER');

-- Sample Restaurants (password: password123)
INSERT INTO restaurants (name, email, password, address, phone, description, is_active) VALUES 
('Pizza Palace', 'pizza@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', '789 Pizza St, New York', '555-0101', 'Best pizza in town with fresh ingredients', true),
('Burger King', 'burger@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', '321 Burger Ave, Los Angeles', '555-0102', 'Flame-grilled burgers and crispy fries', true),
('Sushi Master', 'sushi@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', '654 Sushi Rd, New York', '555-0103', 'Authentic Japanese sushi and sashimi', true);

-- Sample Delivery Persons (password: password123)
INSERT INTO delivery_persons (name, email, password, phone, is_available) VALUES 
('Mike Driver', 'mike@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', '555-0201', true),
('Sarah Walker', 'sarah@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', '555-0202', true);

-- Sample Food Items for Pizza Palace
INSERT INTO food_items (name, description, price, category, is_available, restaurant_id) VALUES 
('Margherita Pizza', 'Classic tomato and mozzarella pizza', 12.99, 'Pizza', true, 1),
('Pepperoni Pizza', 'Pizza with pepperoni and cheese', 14.99, 'Pizza', true, 1),
('BBQ Chicken Pizza', 'Grilled chicken with BBQ sauce and red onions', 16.99, 'Pizza', true, 1),
('Veggie Supreme', 'Bell peppers, mushrooms, onions, and olives', 15.99, 'Pizza', true, 1),
('Caesar Salad', 'Fresh romaine lettuce with caesar dressing', 8.99, 'Salad', true, 1),
('Garden Salad', 'Mixed greens with tomatoes, cucumbers, and vinaigrette', 7.99, 'Salad', true, 1),
('Garlic Bread', 'Crispy bread with garlic butter', 5.99, 'Appetizer', true, 1),
('Mozzarella Sticks', 'Crispy breaded mozzarella with marinara sauce', 6.99, 'Appetizer', true, 1),
('Chocolate Lava Cake', 'Warm chocolate cake with vanilla ice cream', 4.99, 'Dessert', true, 1),
('Tiramisu', 'Classic Italian dessert with coffee and mascarpone', 5.99, 'Dessert', true, 1);

-- Sample Food Items for Burger King
INSERT INTO food_items (name, description, price, category, is_available, restaurant_id) VALUES 
('Whopper', 'Flame-grilled beef patty with fresh vegetables', 9.99, 'Burger', true, 2),
('Double Whopper', 'Two flame-grilled beef patties with fresh vegetables', 12.99, 'Burger', true, 2),
('Chicken Sandwich', 'Crispy chicken breast with lettuce and mayo', 8.99, 'Burger', true, 2),
('Bacon Cheeseburger', 'Beef patty with bacon, cheese, and special sauce', 10.99, 'Burger', true, 2),
('Veggie Burger', 'Plant-based patty with fresh vegetables', 9.99, 'Burger', true, 2),
('French Fries', 'Golden crispy fries', 3.99, 'Sides', true, 2),
('Onion Rings', 'Crispy battered onion rings', 4.99, 'Sides', true, 2),
('Chicken Nuggets', 'Crispy chicken pieces with dipping sauce', 5.99, 'Sides', true, 2),
('Chocolate Shake', 'Rich chocolate milkshake', 3.99, 'Beverage', true, 2),
('Vanilla Shake', 'Creamy vanilla milkshake', 3.99, 'Beverage', true, 2);

-- Sample Food Items for Sushi Master
INSERT INTO food_items (name, description, price, category, is_available, restaurant_id) VALUES 
('California Roll', 'Crab, avocado, and cucumber roll', 7.99, 'Sushi', true, 3),
('Spicy Tuna Roll', 'Fresh tuna with spicy mayo and cucumber', 8.99, 'Sushi', true, 3),
('Dragon Roll', 'Eel and cucumber topped with avocado', 12.99, 'Sushi', true, 3),
('Salmon Nigiri', 'Fresh salmon over sushi rice', 6.99, 'Sushi', true, 3),
('Tuna Nigiri', 'Fresh tuna over sushi rice', 7.99, 'Sushi', true, 3),
('Rainbow Roll', 'California roll topped with assorted fish', 11.99, 'Sushi', true, 3),
('Miso Soup', 'Traditional Japanese soup', 3.99, 'Soup', true, 3),
('Chicken Teriyaki', 'Grilled chicken with teriyaki sauce', 13.99, 'Main Course', true, 3),
('Tempura Shrimp', 'Battered and fried shrimp', 9.99, 'Appetizer', true, 3),
('Edamame', 'Steamed soybeans with sea salt', 4.99, 'Appetizer', true, 3),
('Green Tea Ice Cream', 'Traditional Japanese dessert', 3.99, 'Dessert', true, 3);
