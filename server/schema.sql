-- Ruchulu Database Schema (PostgreSQL)

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Reservations Table
CREATE TABLE IF NOT EXISTS reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  guests TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Menu Items Table
CREATE TABLE IF NOT EXISTS menu_items (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  price NUMERIC NOT NULL,
  veg BOOLEAN NOT NULL,
  category TEXT NOT NULL,
  "desc" TEXT NOT NULL,
  ingredients TEXT NOT NULL,
  image TEXT NOT NULL,
  rating NUMERIC NOT NULL DEFAULT 4.5,
  spicy INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  items JSONB NOT NULL,
  total_amount NUMERIC NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Seeding Menu Items
INSERT INTO menu_items (id, name, price, veg, category, "desc", ingredients, image, rating, spicy) VALUES
-- Andhra Pradesh Specials
('ap1', 'Andhra Chicken Biryani', 340, false, 'Andhra Pradesh Specials', 'Succulent chicken slow-cooked with basmati rice and signature Guntur spices', 'Basmati rice, chicken, Guntur red chilies, signature spice mix, ghee', 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80', 4.8, 3),
('ap2', 'Gongura Chicken', 320, false, 'Andhra Pradesh Specials', 'Tender chicken cooked in a rich, tangy sorrel leaves (gongura) gravy', 'Chicken, gongura leaves, spices, green chilies, onions', 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80', 4.7, 3),
('ap3', 'Kodi Vepudu', 310, false, 'Andhra Pradesh Specials', 'Fiery dry chicken fry tossed with roasted spices and curry leaves', 'Chicken, dry spices, curry leaves, ginger-garlic paste', 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80', 4.9, 3),
('ap4', 'Royyala Iguru', 380, false, 'Andhra Pradesh Specials', 'Traditional Andhra style prawns curry cooked in a thick spicy masala', 'Fresh prawns, onions, green chilies, spices, tamarind', 'https://images.unsplash.com/photo-1625938146369-adc83368bda7?auto=format&fit=crop&w=800&q=80', 4.8, 2),
('ap5', 'Gutti Vankaya Curry', 300, true, 'Andhra Pradesh Specials', 'Stuffed baby eggplant cooked in a creamy roasted peanut, sesame, and coconut gravy', 'Baby eggplant, peanut, sesame, coconut, tamarind', 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80', 4.7, 2),
('ap6', 'Pesarattu', 180, true, 'Andhra Pradesh Specials', 'Healthy whole green gram crepe served with ginger chutney', 'Whole green gram, ginger chutney, green chilies, onions', 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80', 4.6, 1),
('ap7', 'Pulihora', 190, true, 'Andhra Pradesh Specials', 'Tangy tamarind rice tempered with mustard seeds, peanuts, and fresh curry leaves', 'Rice, tamarind paste, peanuts, mustard seeds, green chilies', 'https://images.unsplash.com/photo-1516685018646-549198525c1b?auto=format&fit=crop&w=800&q=80', 4.5, 1),
('ap8', 'Andhra Meals', 390, true, 'Andhra Pradesh Specials', 'Traditional unlimited thali served on banana leaf featuring rice, pappu, ghee, rasam, and pachadi', 'Rice, dal (pappu), rasam, sambar, seasonal curry, curd, ghee, papad', 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80', 4.9, 2),

-- Telangana Specials
('ts1', 'Hyderabadi Dum Biryani', 360, false, 'Telangana Specials', 'World-famous basmati rice cooked on dum with marinated chicken, saffron, and aromatic herbs', 'Basmati rice, marinated chicken, saffron, mint, yogurt, spices', 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80', 4.9, 2),
('ts2', 'Mutton Haleem', 380, false, 'Telangana Specials', 'Slow-cooked stew of mutton, broken wheat, lentils, and pure ghee, garnished with fried onions', 'Mutton, broken wheat, lentils, pure ghee, dry fruits, fried onions', 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80', 4.9, 2),
('ts3', 'Bagara Rice', 200, true, 'Telangana Specials', 'Fragrant basmati rice cooked with whole spices, mint, and coriander leaves', 'Basmati rice, mint, coriander, whole spices, onions', 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80', 4.7, 1),
('ts4', 'Mirchi Ka Salan', 220, true, 'Telangana Specials', 'Tangy and spicy green chili curry prepared with peanuts, sesame seeds, and tamarind', 'Green chilies, peanuts, sesame seeds, tamarind, spices', 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80', 4.5, 3),
('ts5', 'Sarva Pindi', 170, true, 'Telangana Specials', 'Savory rice flour pancake with chana dal, peanuts, sesame seeds, and green chilies', 'Rice flour, chana dal, peanuts, sesame seeds, green chilies, garlic', 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80', 4.6, 2),
('ts6', 'Sakinalu', 150, true, 'Telangana Specials', 'Traditional concentric crispy snacks prepared with rice flour and sesame seeds', 'Rice flour, sesame seeds, ajwain, oil, salt', 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80', 4.5, 1),
('ts7', 'Telangana Chicken Curry', 330, false, 'Telangana Specials', 'Rustic chicken curry cooked with dry coconut, poppy seeds, and local spice blends', 'Chicken, onions, local spices, coconut', 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80', 4.8, 3),
('ts8', 'Telangana Thali', 410, true, 'Telangana Specials', 'Authentic regional thali showcasing Bagara rice, Sajja rotte, native vegetable curries, and pickles', 'Rice, bagara rice, sarva pindi, sajja rotte, native curries, pickles', 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80', 4.8, 2),

-- Drinks
('d1', 'Virgin Mojito', 150, true, 'Premium Drinks', 'Cooling traditional mocktail with fresh mint leaves, lime juice, sugar syrup, and soda', 'Lime, mint, club soda, sugar syrup, ice', 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80', 4.5, 1),
('d2', 'Blue Lagoon', 160, true, 'Premium Drinks', 'Vibrant blue mocktail with blue curacao syrup, lemon juice, sprite, and club soda', 'Blue curacao, lemon juice, club soda, ice', 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=800&q=80', 4.6, 1),
('d3', 'Watermelon Mint Cooler', 150, true, 'Premium Drinks', 'Chilled watermelon juice muddled with mint leaves and fresh lime', 'Watermelon, mint, lime juice, black salt', 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80', 4.7, 1),
('d4', 'Mango Sunrise', 180, true, 'Premium Drinks', 'Exotic layers of mango juice, orange pulp, and grenadine syrup served over crushed ice', 'Mango juice, orange pulp, grenadine, ice', 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80', 4.8, 1),
('d5', 'Pineapple Splash', 160, true, 'Premium Drinks', 'Sweet pineapple nectar combined with coconut cream and splash of soda', 'Pineapple juice, coconut cream, soda, ice', 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80', 4.6, 1),
('d6', 'Watermelon Juice', 120, true, 'Premium Drinks', 'Freshly pressed sweet watermelon juice without any additives', 'Fresh watermelon, mint leaf', 'https://images.unsplash.com/photo-1589733901241-5e3a6763d53e?auto=format&fit=crop&w=800&q=80', 4.5, 1),
('d7', 'Orange Juice', 130, true, 'Premium Drinks', 'Squeezed fresh orange juice packed with natural Vitamin C', 'Oranges, ice', 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80', 4.7, 1),
('d8', 'Sweet Lime Juice', 120, true, 'Premium Drinks', 'Fresh mosambi juice, refreshing and perfect for hot days', 'Mosambi (sweet lime), black salt, sugar', 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80', 4.6, 1),
('d9', 'Pineapple Juice', 130, true, 'Premium Drinks', 'Cold pressed fresh sweet pineapple juice', 'Pineapple, black salt, ice', 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80', 4.5, 1),
('d10', 'Mango Juice', 170, true, 'Premium Drinks', 'Creamy pureed mango juice using finest local harvest mangoes', 'Mango pulp, milk/water, ice', 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=800&q=80', 4.8, 1),
('d11', 'Panakam', 120, true, 'Premium Drinks', 'Traditional festive sweet drink flavored with jaggery, cardamom, and black pepper', 'Jaggery, black pepper, cardamom, dry ginger, holy basil', 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80', 4.7, 1),
('d12', 'Majjiga (Spiced Buttermilk)', 90, true, 'Premium Drinks', 'Traditional cooling curd beverage blended with ginger, green chili, and curry leaves', 'Curd, water, ginger, curry leaves, coriander, green chili, salt', 'https://images.unsplash.com/photo-1571244856353-808f9157583c?auto=format&fit=crop&w=800&q=80', 4.8, 1),
('d13', 'Nannari Sharbat', 130, true, 'Premium Drinks', 'Cooling traditional syrup drink prepared from sarsaparilla roots and lemon juice', 'Nannari syrup, lemon juice, soaked sabja seeds, water', 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80', 4.6, 1),
('d14', 'Rose Milk', 140, true, 'Premium Drinks', 'Classic sweet drink of chilled milk flavored with organic rose syrup', 'Chilled milk, organic rose syrup, sweet sabja seeds', 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80', 4.7, 1)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  price = EXCLUDED.price,
  veg = EXCLUDED.veg,
  category = EXCLUDED.category,
  "desc" = EXCLUDED.desc,
  ingredients = EXCLUDED.ingredients,
  image = EXCLUDED.image,
  rating = EXCLUDED.rating,
  spicy = EXCLUDED.spicy;
