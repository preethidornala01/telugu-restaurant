const rawMenuData = [
  {
    state: "Andhra Pradesh Specials",
    dishes: [
      { id: "ap1", name: "Andhra Chicken Biryani", price: 420, veg: false, desc: "Aromatic basmati rice cooked with country chicken and spicy Guntur ground spices", ingredients: "Basmati rice, chicken, Guntur red chili, ghee, spices" },
      { id: "ap2", name: "Gongura Chicken", price: 460, veg: false, desc: "Tangy country chicken curry cooked with sour sorrel leaves and spices", ingredients: "Chicken, gongura leaves, green chilies, coriander" },
      { id: "ap3", name: "Kodi Vepudu", price: 400, veg: false, desc: "Crispy fried chicken tossed with caramelized onions and Andhra spice mix", ingredients: "Chicken, red onion, curry leaves, pepper, cumin" },
      { id: "ap4", name: "Royyala Iguru", price: 490, veg: false, desc: "Semi-gravy prawns cooked in rich onion-tomato masala and green chilies", ingredients: "Prawns, onions, ginger-garlic paste, fresh coconut" },
      { id: "ap5", name: "Gutti Vankaya Curry", price: 300, veg: true, desc: "Stuffed baby eggplant cooked in a creamy roasted peanut, sesame, and coconut gravy", ingredients: "Baby eggplant, peanut, sesame, coconut, tamarind" },
      { id: "ap6", name: "Pesarattu", price: 180, veg: true, desc: "Healthy green gram crepe served with ginger and coconut chutneys", ingredients: "Whole green gram, ginger, green chili, rice" },
      { id: "ap7", name: "Pulihora", price: 160, veg: true, desc: "Traditional tangy tamarind rice tempered with mustard, peanuts, and curry leaves", ingredients: "Rice, tamarind pulp, roasted peanuts, green chilies, turmeric" },
      { id: "ap8", name: "Andhra Meals", price: 350, veg: true, desc: "Unlimited authentic Andhra feast with Pappu, Charu, Avakaya, Curds, and Ghee", ingredients: "Rice, dal, rasam, mango pickle, ghee, buttermilk" }
    ]
  },
  {
    state: "Telangana Specials",
    dishes: [
      { id: "ts1", name: "Hyderabadi Dum Biryani", price: 450, veg: false, desc: "World-famous basmati rice cooked on dum with marinated meat and saffron", ingredients: "Aged basmati rice, lamb, yogurt, mint, saffron, rose water" },
      { id: "ts2", name: "Mutton Haleem", price: 480, veg: false, desc: "Slow-cooked stew of mutton, broken wheat, lentils, ghee, and exotic spices", ingredients: "Mutton, broken wheat, lentils, pure ghee, fried onions, lemon" },
      { id: "ts3", name: "Bagara Rice", price: 200, veg: true, desc: "Simple yet aromatic rice tempered with whole spices, mint, and coriander", ingredients: "Basmati rice, mint, bay leaves, cloves, cardamoms" },
      { id: "ts4", name: "Mirchi Ka Salan", price: 240, veg: true, desc: "Tangy and spicy green chili curry made with roasted peanut-sesame paste", ingredients: "Bhavnagri chilies, peanut, sesame, tamarind, cumin" },
      { id: "ts5", name: "Sarva Pindi", price: 150, veg: true, desc: "Savory pancake made with rice flour, chana dal, peanuts, and sesame seeds", ingredients: "Rice flour, peanuts, chana dal, garlic, green chili" },
      { id: "ts6", name: "Sakinalu", price: 120, veg: true, desc: "Traditional concentric crispy deep-fried rice flour snack with sesame", ingredients: "Rice flour, sesame seeds, carom seeds, cumin" },
      { id: "ts7", name: "Telangana Chicken Curry", price: 410, veg: false, desc: "Rustic, spicy country chicken curry prepared in regional home-style recipe", ingredients: "Country chicken, onions, green chilies, home ground masala" },
      { id: "ts8", name: "Telangana Thali", price: 380, veg: true, desc: "Hearty regional thali featuring Bagara Annam, Sarva Pindi, and spicy curries", ingredients: "Bagara rice, dal, Telangana vegetable curries, sweet" }
    ]
  },
  {
    state: "Premium Drinks",
    dishes: [
      { id: "d1", name: "Virgin Mojito", price: 180, veg: true, desc: "Refreshing mocktail of muddled mint leaves, lime juice, and sparkling soda", ingredients: "Mint leaves, lime juice, sugar, club soda, ice" },
      { id: "d2", name: "Blue Lagoon", price: 190, veg: true, desc: "Cooling tropical mocktail made with blue curaçao syrup, lemon, and sprite", ingredients: "Blue curaçao, lemonade, sprite, lemon slice" },
      { id: "d3", name: "Watermelon Mint Cooler", price: 185, veg: true, desc: "Fresh blended watermelon with hand-torn mint leaves and lime splash", ingredients: "Fresh watermelon, mint, lime, black salt" },
      { id: "d4", name: "Mango Sunrise", price: 200, veg: true, desc: "Layered mocktail featuring sweet Alphonso mango pulp and grenadine splash", ingredients: "Mango pulp, orange juice, grenadine, lime" },
      { id: "d5", name: "Pineapple Splash", price: 180, veg: true, desc: "Zesty fresh pineapple juice with sparkling club soda and rock salt", ingredients: "Pineapple juice, soda, lime, roasted cumin powder" },
      { id: "d6", name: "Watermelon Juice", price: 150, veg: true, desc: "Freshly squeezed sweet watermelon juice served chilled", ingredients: "Watermelon, mint sprig" },
      { id: "d7", name: "Orange Juice", price: 160, veg: true, desc: "Freshly squeezed Valencia orange juice full of natural vitamins", ingredients: "Orange, ice" },
      { id: "d8", name: "Sweet Lime Juice", price: 150, veg: true, desc: "Fresh Mosambi juice with black salt and hint of ginger juice", ingredients: "Sweet lime, ginger, black salt" },
      { id: "d9", name: "Pineapple Juice", price: 155, veg: true, desc: "Pure fresh pineapple juice with a touch of honey", ingredients: "Pineapple, honey, ice" },
      { id: "d10", name: "Mango Juice", price: 170, veg: true, desc: "Creamy pureed mango juice using finest local harvest mangoes", ingredients: "Mango pulp, milk/water, ice" },
      { id: "d11", name: "Panakam", price: 120, veg: true, desc: "Traditional festive sweet drink flavored with jaggery, cardamom, and black pepper", ingredients: "Jaggery, black pepper, cardamom, dry ginger, holy basil" },
      { id: "d12", name: "Majjiga (Spiced Buttermilk)", price: 90, veg: true, desc: "Traditional cooling curd beverage blended with ginger, green chili, and curry leaves", ingredients: "Curd, water, ginger, curry leaves, coriander, green chili, salt" },
      { id: "d13", name: "Nannari Sharbat", price: 130, veg: true, desc: "Cooling traditional syrup drink prepared from sarsaparilla roots and lemon juice", ingredients: "Nannari syrup, lemon juice, soaked sabja seeds, water" },
      { id: "d14", name: "Rose Milk", price: 140, veg: true, desc: "Classic sweet drink of chilled milk flavored with organic rose syrup", ingredients: "Chilled milk, organic rose syrup, sweet sabja seeds" }
    ]
  }
];

const dishImages = {
  "andhra chicken biryani": "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80",
  "gongura chicken": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
  "kodi vepudu": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
  "royyala iguru": "https://images.unsplash.com/photo-1625938146369-adc83368bda7?auto=format&fit=crop&w=800&q=80",
  "gutti vankaya curry": "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80",
  "pesarattu": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80",
  "pulihora": "https://images.unsplash.com/photo-1516685018646-549198525c1b?auto=format&fit=crop&w=800&q=80",
  "andhra meals": "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80",
  "hyderabadi dum biryani": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
  "mutton haleem": "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80",
  "bagara rice": "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80",
  "mirchi ka salan": "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
  "sarva pindi": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  "sakinalu": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
  "telangana chicken curry": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
  "telangana thali": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  "virgin mojito": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
  "blue lagoon": "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=800&q=80",
  "watermelon mint cooler": "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80",
  "mango sunrise": "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80",
  "pineapple splash": "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80",
  "watermelon juice": "https://images.unsplash.com/photo-1589733901241-5e3a6763d53e?auto=format&fit=crop&w=800&q=80",
  "orange juice": "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80",
  "sweet lime juice": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
  "pineapple juice": "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80",
  "mango juice": "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=800&q=80",
  "panakam": "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80",
  "majjiga (spiced buttermilk)": "https://images.unsplash.com/photo-1571244856353-808f9157583c?auto=format&fit=crop&w=800&q=80",
  "nannari sharbat": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
  "rose milk": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80"
};

const getDishImage = (name) => {
  const n = name.toLowerCase().trim();
  return dishImages[n] || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80";
};

const getSpiciness = (dish) => {
  const text = (dish.name + " " + dish.desc + " " + dish.ingredients).toLowerCase();
  if (text.includes("spicy") || text.includes("guntur") || text.includes("mirchi")) return 3; // High
  if (text.includes("chili") || text.includes("pepper") || text.includes("ginger") || text.includes("curry")) return 2; // Medium
  return 1; // Mild
};

const getRating = (id) => {
  const charCodeSum = id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return (4.5 + (charCodeSum % 5) * 0.1).toFixed(1);
};

const menuData = rawMenuData.map(categoryObj => ({
  ...categoryObj,
  dishes: categoryObj.dishes.map(dish => ({
    ...dish,
    stateName: categoryObj.state,
    image: getDishImage(dish.name),
    spicy: getSpiciness(dish),
    rating: getRating(dish.id)
  }))
}));

export default menuData;

export const stateNames = menuData.map(s => s.state);

export const featuredDishes = [
  menuData[0].dishes[0], // Andhra Chicken Biryani
  menuData[0].dishes[1], // Gongura Chicken
  menuData[1].dishes[0], // Hyderabadi Dum Biryani
  menuData[1].dishes[1], // Mutton Haleem
  menuData[2].dishes[2], // Watermelon Mint Cooler
  menuData[2].dishes[10], // Panakam
];

export const chefSpecials = [
  { ...menuData[1].dishes[0], chefNote: "Authentic Hyderabadi Dum Biryani cooked on slow charcoal fire with premium spices." },
  { ...menuData[0].dishes[1], chefNote: "Tender chicken cooked with tang of sour sorrel leaves — a signature of Godavari." },
  { ...menuData[1].dishes[1], chefNote: "Rich wheat, barley, and meat stew slow-cooked for 8 hours for a melt-in-mouth texture." },
  { ...menuData[2].dishes[11], chefNote: "Cool buttermilk blended with crushed ginger and curry leaves to perfect your feast." }
];

export const testimonials = [
  { id: 1, name: "Suresh Babu", text: "The Gongura Chicken took me straight back to my grandmother's kitchen in Guntur. Ruchulu represents the zenith of Telugu dining.", rating: 5, location: "Vijayawada" },
  { id: 2, name: "Haritha Reddy", text: "Ruchulu's Hyderabadi Dum Biryani is the absolute best I have ever had. True flavors of Telangana in a magnificent dark luxury salon.", rating: 5, location: "Hyderabad" },
  { id: 3, name: "Kiran Kumar", text: "Excellent spicy Kodi Vepudu and refreshing Panakam. Maximum flavor and absolute visual beauty. Highly recommended!", rating: 5, location: "Warangal" }
];
