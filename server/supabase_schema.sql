-- ==========================================
-- RUCHULU - TELUGU CUISINE SUPABASE SCHEMA
-- ==========================================

-- Enable UUID generation extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('admin', 'customer')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Menu Items Table
CREATE TABLE IF NOT EXISTS menu_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Andhra Specials', 'Telangana Specials', 'Mocktails', 'Fresh Juices', 'Traditional Drinks')),
  description TEXT NOT NULL,
  price NUMERIC NOT NULL CHECK (price >= 0),
  image_url TEXT NOT NULL,
  is_veg BOOLEAN NOT NULL DEFAULT true,
  is_available BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Reservations Table
CREATE TABLE IF NOT EXISTS reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  reservation_date DATE NOT NULL,
  reservation_time TIME NOT NULL,
  guests INTEGER NOT NULL CHECK (guests > 0),
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Confirmed', 'Cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  total_amount NUMERIC NOT NULL CHECK (total_amount >= 0),
  order_status TEXT NOT NULL DEFAULT 'Pending' CHECK (order_status IN ('Pending', 'Preparing', 'Ready', 'Delivered')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  menu_item_id UUID REFERENCES menu_items(id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  price NUMERIC NOT NULL CHECK (price >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_menu_items_category ON menu_items(category);
CREATE INDEX IF NOT EXISTS idx_reservations_email ON reservations(email);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- ROW LEVEL SECURITY POLICIES
-- ==========================================

-- Users Policies
CREATE POLICY "Allow public read access for users lookup" ON users FOR SELECT USING (true);
CREATE POLICY "Allow users to update their own profile" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Allow users to insert their own profile" ON users FOR INSERT WITH CHECK (true);

-- Menu Items Policies
CREATE POLICY "Allow read access for anyone" ON menu_items FOR SELECT USING (true);
CREATE POLICY "Allow write/update access only for admins" ON menu_items FOR ALL USING (
  EXISTS (
    SELECT 1 FROM users WHERE users.id = auth.uid() AND users.role = 'admin'
  )
);

-- Reservations Policies
CREATE POLICY "Allow anyone to create reservations" ON reservations FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow users/guests to select their own reservations by email" ON reservations FOR SELECT USING (
  email = (SELECT email FROM users WHERE users.id = auth.uid())
);
CREATE POLICY "Allow admin full access to reservations" ON reservations FOR ALL USING (
  EXISTS (
    SELECT 1 FROM users WHERE users.id = auth.uid() AND users.role = 'admin'
  )
);

-- Orders Policies
CREATE POLICY "Allow authenticated users to insert orders" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Allow users to view their own orders" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Allow admin full access to orders" ON orders FOR ALL USING (
  EXISTS (
    SELECT 1 FROM users WHERE users.id = auth.uid() AND users.role = 'admin'
  )
);

-- Order Items Policies
CREATE POLICY "Allow authenticated users to insert order items" ON order_items FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM orders WHERE orders.id = order_id AND orders.user_id = auth.uid()
  )
);
CREATE POLICY "Allow users to view their own order items" ON order_items FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM orders WHERE orders.id = order_id AND orders.user_id = auth.uid()
  )
);
CREATE POLICY "Allow admin to manage all order items" ON order_items FOR ALL USING (
  EXISTS (
    SELECT 1 FROM users WHERE users.id = auth.uid() AND users.role = 'admin'
  )
);

-- ==========================================
-- SEED SAMPLE MENU DATA
-- ==========================================
INSERT INTO menu_items (name, category, description, price, image_url, is_veg, is_available) VALUES
-- Andhra Specials
('Andhra Chicken Biryani', 'Andhra Specials', 'Succulent chicken slow-cooked with basmati rice and signature Guntur spices', 340.00, 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80', false, true),
('Gongura Chicken', 'Andhra Specials', 'Tender chicken cooked in a rich, tangy sorrel leaves (gongura) gravy', 320.00, 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80', false, true),
('Kodi Vepudu', 'Andhra Specials', 'Fiery dry chicken fry tossed with roasted spices and curry leaves', 310.00, 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80', false, true),
('Royyala Iguru', 'Andhra Specials', 'Traditional Andhra style prawns curry cooked in a thick spicy masala', 380.00, 'https://images.unsplash.com/photo-1625938146369-adc83368bda7?auto=format&fit=crop&w=800&q=80', false, true),
('Gutti Vankaya Curry', 'Andhra Specials', 'Stuffed baby eggplant cooked in a creamy roasted peanut, sesame, and coconut gravy', 300.00, 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80', true, true),
('Pesarattu', 'Andhra Specials', 'Healthy whole green gram crepe served with ginger chutney', 180.00, 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80', true, true),
('Pulihora', 'Andhra Specials', 'Tangy tamarind rice tempered with mustard seeds, peanuts, and fresh curry leaves', 190.00, 'https://images.unsplash.com/photo-1516685018646-549198525c1b?auto=format&fit=crop&w=800&q=80', true, true),
('Andhra Meals', 'Andhra Specials', 'Traditional unlimited thali served on banana leaf featuring rice, pappu, ghee, rasam, and pachadi', 390.00, 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80', true, true),

-- Telangana Specials
('Hyderabadi Dum Biryani', 'Telangana Specials', 'World-famous basmati rice cooked on dum with marinated chicken, saffron, and aromatic herbs', 360.00, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80', false, true),
('Mutton Haleem', 'Telangana Specials', 'Slow-cooked stew of mutton, broken wheat, lentils, and pure ghee, garnished with fried onions', 380.00, 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80', false, true),
('Bagara Rice', 'Telangana Specials', 'Fragrant basmati rice cooked with whole spices, mint, and coriander leaves', 200.00, 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80', true, true),
('Mirchi Ka Salan', 'Telangana Specials', 'Tangy and spicy green chili curry prepared with peanuts, sesame seeds, and tamarind', 220.00, 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80', true, true),
('Sarva Pindi', 'Telangana Specials', 'Savory rice flour pancake with chana dal, peanuts, sesame seeds, and green chilies', 170.00, 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80', true, true),
('Sakinalu', 'Telangana Specials', 'Traditional concentric crispy snacks prepared with rice flour and sesame seeds', 150.00, 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80', true, true),
('Telangana Chicken Curry', 'Telangana Specials', 'Rustic chicken curry cooked with dry coconut, poppy seeds, and local spice blends', 330.00, 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80', false, true),
('Telangana Thali', 'Telangana Specials', 'Authentic regional thali showcasing Bagara rice, Sajja rotte, native vegetable curries, and pickles', 410.00, 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80', true, true),

-- Mocktails
('Virgin Mojito', 'Mocktails', 'Cooling traditional mocktail with fresh mint leaves, lime juice, sugar syrup, and soda', 150.00, 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80', true, true),
('Blue Lagoon', 'Mocktails', 'Vibrant blue mocktail with blue curacao syrup, lemon juice, sprite, and club soda', 160.00, 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=800&q=80', true, true),
('Watermelon Mint Cooler', 'Mocktails', 'Chilled watermelon juice muddled with mint leaves and fresh lime', 150.00, 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80', true, true),
('Mango Sunrise', 'Mocktails', 'Exotic layers of mango juice, orange pulp, and grenadine syrup served over crushed ice', 180.00, 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80', true, true),

-- Fresh Juices
('Watermelon Juice', 'Fresh Juices', 'Freshly pressed sweet watermelon juice without any additives', 120.00, 'https://images.unsplash.com/photo-1589733901241-5e3a6763d53e?auto=format&fit=crop&w=800&q=80', true, true),
('Orange Juice', 'Fresh Juices', 'Squeezed fresh orange juice packed with natural Vitamin C', 130.00, 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80', true, true),
('Sweet Lime Juice', 'Fresh Juices', 'Fresh mosambi juice, refreshing and perfect for hot days', 120.00, 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80', true, true),

-- Traditional Drinks
('Panakam', 'Traditional Drinks', 'Traditional festive sweet drink flavored with jaggery, cardamom, and black pepper', 120.00, 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80', true, true),
('Majjiga (Spiced Buttermilk)', 'Traditional Drinks', 'Traditional cooling curd beverage blended with ginger, green chili, and curry leaves', 90.00, 'https://images.unsplash.com/photo-1571244856353-808f9157583c?auto=format&fit=crop&w=800&q=80', true, true),
('Nannari Sharbat', 'Traditional Drinks', 'Cooling traditional syrup drink prepared from sarsaparilla roots and lemon juice', 130.00, 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80', true, true),
('Rose Milk', 'Traditional Drinks', 'Classic sweet drink of chilled milk flavored with organic rose syrup', 140.00, 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80', true, true)
ON CONFLICT DO NOTHING;
