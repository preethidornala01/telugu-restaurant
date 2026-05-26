const express = require('express')
const router = express.Router()
const supabase = require('../db')

// Static Menu Seed Data
const staticMenu = [
  // Andhra Pradesh Specials
  { id: "ap1", name: "Andhra Chicken Biryani", price: 340, veg: false, category: "Andhra Pradesh Specials", desc: "Succulent chicken slow-cooked with basmati rice and signature Guntur spices", ingredients: "Basmati rice, chicken, Guntur red chilies, signature spice mix, ghee", image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80", rating: 4.8, spicy: 3 },
  { id: "ap2", name: "Gongura Chicken", price: 320, veg: false, category: "Andhra Pradesh Specials", desc: "Tender chicken cooked in a rich, tangy sorrel leaves (gongura) gravy", ingredients: "Chicken, gongura leaves, spices, green chilies, onions", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80", rating: 4.7, spicy: 3 },
  { id: "ap3", name: "Kodi Vepudu", price: 310, veg: false, category: "Andhra Pradesh Specials", desc: "Fiery dry chicken fry tossed with roasted spices and curry leaves", ingredients: "Chicken, dry spices, curry leaves, ginger-garlic paste", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80", rating: 4.9, spicy: 3 },
  { id: "ap4", name: "Royyala Iguru", price: 380, veg: false, category: "Andhra Pradesh Specials", desc: "Traditional Andhra style prawns curry cooked in a thick spicy masala", ingredients: "Fresh prawns, onions, green chilies, spices, tamarind", image: "https://images.unsplash.com/photo-1625938146369-adc83368bda7?auto=format&fit=crop&w=800&q=80", rating: 4.8, spicy: 2 },
  { id: "ap5", name: "Gutti Vankaya Curry", price: 300, veg: true, category: "Andhra Pradesh Specials", desc: "Stuffed baby eggplant cooked in a creamy roasted peanut, sesame, and coconut gravy", ingredients: "Baby eggplant, peanut, sesame, coconut, tamarind", image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80", rating: 4.7, spicy: 2 },
  { id: "ap6", name: "Pesarattu", price: 180, veg: true, category: "Andhra Pradesh Specials", desc: "Healthy whole green gram crepe served with ginger chutney", ingredients: "Whole green gram, ginger chutney, green chilies, onions", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80", rating: 4.6, spicy: 1 },
  { id: "ap7", name: "Pulihora", price: 190, veg: true, category: "Andhra Pradesh Specials", desc: "Tangy tamarind rice tempered with mustard seeds, peanuts, and fresh curry leaves", ingredients: "Rice, tamarind paste, peanuts, mustard seeds, green chilies", image: "https://images.unsplash.com/photo-1516685018646-549198525c1b?auto=format&fit=crop&w=800&q=80", rating: 4.5, spicy: 1 },
  { id: "ap8", name: "Andhra Meals", price: 390, veg: true, category: "Andhra Pradesh Specials", desc: "Traditional unlimited thali served on banana leaf featuring rice, pappu, ghee, rasam, and pachadi", ingredients: "Rice, dal (pappu), rasam, sambar, seasonal curry, curd, ghee, papad", image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80", rating: 4.9, spicy: 2 },

  // Telangana Specials
  { id: "ts1", name: "Hyderabadi Dum Biryani", price: 360, veg: false, category: "Telangana Specials", desc: "World-famous basmati rice cooked on dum with marinated chicken, saffron, and aromatic herbs", ingredients: "Basmati rice, marinated chicken, saffron, mint, yogurt, spices", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80", rating: 4.9, spicy: 2 },
  { id: "ts2", name: "Mutton Haleem", price: 380, veg: false, category: "Telangana Specials", desc: "Slow-cooked stew of mutton, broken wheat, lentils, and pure ghee, garnished with fried onions", ingredients: "Mutton, broken wheat, lentils, pure ghee, dry fruits, fried onions", image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80", rating: 4.9, spicy: 2 },
  { id: "ts3", name: "Bagara Rice", price: 200, veg: true, category: "Telangana Specials", desc: "Fragrant basmati rice cooked with whole spices, mint, and coriander leaves", ingredients: "Basmati rice, mint, coriander, whole spices, onions", image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80", rating: 4.7, spicy: 1 },
  { id: "ts4", name: "Mirchi Ka Salan", price: 220, veg: true, category: "Telangana Specials", desc: "Tangy and spicy green chili curry prepared with peanuts, sesame seeds, and tamarind", ingredients: "Green chilies, peanuts, sesame seeds, tamarind, spices", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80", rating: 4.5, spicy: 3 },
  { id: "ts5", name: "Sarva Pindi", price: 170, veg: true, category: "Telangana Specials", desc: "Savory rice flour pancake with chana dal, peanuts, sesame seeds, and green chilies", ingredients: "Rice flour, chana dal, peanuts, sesame seeds, green chilies, garlic", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80", rating: 4.6, spicy: 2 },
  { id: "ts6", name: "Sakinalu", price: 150, veg: true, category: "Telangana Specials", desc: "Traditional concentric crispy snacks prepared with rice flour and sesame seeds", ingredients: "Rice flour, sesame seeds, ajwain, oil, salt", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80", rating: 4.5, spicy: 1 },
  { id: "ts7", name: "Telangana Chicken Curry", price: 330, veg: false, category: "Telangana Specials", desc: "Rustic chicken curry cooked with dry coconut, poppy seeds, and local spice blends", ingredients: "Chicken, onions, local spices, coconut", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80", rating: 4.8, spicy: 3 },
  { id: "ts8", name: "Telangana Thali", price: 410, veg: true, category: "Telangana Specials", desc: "Authentic regional thali showcasing Bagara rice, Sajja rotte, native vegetable curries, and pickles", ingredients: "Rice, bagara rice, sarva pindi, sajja rotte, native curries, pickles", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80", rating: 4.8, spicy: 2 },

  // Drinks
  { id: "d1", name: "Virgin Mojito", price: 150, veg: true, category: "Premium Drinks", desc: "Cooling traditional mocktail with fresh mint leaves, lime juice, sugar syrup, and soda", ingredients: "Lime, mint, club soda, sugar syrup, ice", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80", rating: 4.5, spicy: 1 },
  { id: "d2", name: "Blue Lagoon", price: 160, veg: true, category: "Premium Drinks", desc: "Vibrant blue mocktail with blue curacao syrup, lemon juice, sprite, and club soda", ingredients: "Blue curacao, lemon juice, club soda, ice", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=800&q=80", rating: 4.6, spicy: 1 },
  { id: "d3", name: "Watermelon Mint Cooler", price: 150, veg: true, category: "Premium Drinks", desc: "Chilled watermelon juice muddled with mint leaves and fresh lime", ingredients: "Watermelon, mint, lime juice, black salt", image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80", rating: 4.7, spicy: 1 },
  { id: "d4", name: "Mango Sunrise", price: 180, veg: true, category: "Premium Drinks", desc: "Exotic layers of mango juice, orange pulp, and grenadine syrup served over crushed ice", ingredients: "Mango juice, orange pulp, grenadine, ice", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80", rating: 4.8, spicy: 1 },
  { id: "d5", name: "Pineapple Splash", price: 160, veg: true, category: "Premium Drinks", desc: "Sweet pineapple nectar combined with coconut cream and splash of soda", ingredients: "Pineapple juice, coconut cream, soda, ice", image: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80", rating: 4.6, spicy: 1 },
  { id: "d6", name: "Watermelon Juice", price: 120, veg: true, category: "Premium Drinks", desc: "Freshly pressed sweet watermelon juice without any additives", ingredients: "Fresh watermelon, mint leaf", image: "https://images.unsplash.com/photo-1589733901241-5e3a6763d53e?auto=format&fit=crop&w=800&q=80", rating: 4.5, spicy: 1 },
  { id: "d7", name: "Orange Juice", price: 130, veg: true, category: "Premium Drinks", desc: "Squeezed fresh orange juice packed with natural Vitamin C", ingredients: "Oranges, ice", image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80", rating: 4.7, spicy: 1 },
  { id: "d8", name: "Sweet Lime Juice", price: 120, veg: true, category: "Premium Drinks", desc: "Fresh mosambi juice, refreshing and perfect for hot days", ingredients: "Mosambi (sweet lime), black salt, sugar", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80", rating: 4.6, spicy: 1 },
  { id: "d9", name: "Pineapple Juice", price: 130, veg: true, category: "Premium Drinks", desc: "Cold pressed fresh sweet pineapple juice", ingredients: "Pineapple, black salt, ice", image: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80", rating: 4.5, spicy: 1 },
  { id: "d10", name: "Mango Juice", price: 170, veg: true, category: "Premium Drinks", desc: "Creamy pureed mango juice using finest local harvest mangoes", ingredients: "Mango pulp, milk/water, ice", image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=800&q=80", rating: 4.8, spicy: 1 },
  { id: "d11", name: "Panakam", price: 120, veg: true, category: "Premium Drinks", desc: "Traditional festive sweet drink flavored with jaggery, cardamom, and black pepper", ingredients: "Jaggery, black pepper, cardamom, dry ginger, holy basil", image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80", rating: 4.7, spicy: 1 },
  { id: "d12", name: "Majjiga (Spiced Buttermilk)", price: 90, veg: true, category: "Premium Drinks", desc: "Traditional cooling curd beverage blended with ginger, green chili, and curry leaves", ingredients: "Curd, water, ginger, curry leaves, coriander, green chili, salt", image: "https://images.unsplash.com/photo-1571244856353-808f9157583c?auto=format&fit=crop&w=800&q=80", rating: 4.8, spicy: 1 },
  { id: "d13", name: "Nannari Sharbat", price: 130, veg: true, category: "Premium Drinks", desc: "Cooling traditional syrup drink prepared from sarsaparilla roots and lemon juice", ingredients: "Nannari syrup, lemon juice, soaked sabja seeds, water", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80", rating: 4.6, spicy: 1 },
  { id: "d14", name: "Rose Milk", price: 140, veg: true, category: "Premium Drinks", desc: "Classic sweet drink of chilled milk flavored with organic rose syrup", ingredients: "Chilled milk, organic rose syrup, sweet sabja seeds", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80", rating: 4.7, spicy: 1 }
]

// GET /api/menu (Read all items)
router.get('/', async (req, res) => {
  try {
    const isMock = process.env.SUPABASE_URL === 'https://your-project.supabase.co'

    if (!isMock) {
      const { data: items, error } = await supabase
        .from('menu_items')
        .select('*')
        .order('id')

      if (error) throw error

      if (items && items.length > 0) {
        return res.json(items)
      }
    }
  } catch (err) {
    console.error('Supabase Fetch Menu Error (switching to local mock data):', err.message)
  }

  // Fallback to staticMenu array
  res.json(staticMenu)
})

module.exports = router
