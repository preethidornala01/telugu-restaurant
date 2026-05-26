import { motion } from 'framer-motion'
import { HiPlus, HiStar } from 'react-icons/hi'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'

export default function DishCard({ dish, index = 0 }) {
  const { addItem } = useCart()
  const { isDark } = useTheme()

  const vegColor = dish.veg ? '#10B981' : '#EF4444' // Emerald Green and Red

  const handleOrderNow = () => {
    addItem(dish)
    // Wait, let's open the cart drawer if they click Order Now
    // We can assume the order flow adds to cart and can be checked out
  }

  // Generate spicy string
  const spicyIndicator = () => {
    if (dish.spicy === 3) return '🌶️🌶️🌶️ Hot';
    if (dish.spicy === 2) return '🌶️🌶️ Medium';
    return '🌶️ Mild';
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -8, boxShadow: '0 20px 30px rgba(0,0,0,0.35)' }}
      className="flex flex-col h-[520px] rounded-xl overflow-hidden border transition-all duration-500 group relative"
      style={{
        background: isDark ? 'var(--color-charcoal-dark)' : '#ffffff',
        borderColor: isDark ? 'rgba(212, 175, 55, 0.15)' : 'rgba(109, 7, 26, 0.1)',
      }}
    >
      {/* Food Image Container */}
      <div className="h-56 w-full overflow-hidden relative shrink-0">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Veg/Non-veg badge */}
        <div 
          className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md"
          style={{ 
            background: isDark ? 'rgba(18, 18, 18, 0.8)' : 'rgba(255, 255, 255, 0.9)', 
            color: isDark ? 'var(--color-ivory-white)' : 'var(--color-matte-black)'
          }}
        >
          <span className="w-2 h-2 rounded-sm border" style={{ borderColor: vegColor, background: vegColor }} />
          {dish.veg ? 'Veg' : 'Non-Veg'}
        </div>

        {/* Spiciness Level badge */}
        <div 
          className="absolute top-3 right-3 flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md"
          style={{ 
            background: isDark ? 'rgba(18, 18, 18, 0.8)' : 'rgba(255, 255, 255, 0.9)', 
            color: 'var(--color-royal-gold)'
          }}
        >
          {spicyIndicator()}
        </div>

        {/* State Label bottom left */}
        <div className="absolute bottom-3 left-3 text-[10px] font-bold tracking-widest uppercase text-white/90 bg-[var(--color-deep-burgundy)] px-2 py-0.5 rounded">
          {dish.stateName}
        </div>

        {/* Rating badge bottom right */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/70 px-2.5 py-0.5 rounded text-xs font-bold text-[var(--color-royal-gold)]">
          <HiStar className="w-3.5 h-3.5 fill-[var(--color-royal-gold)]" />
          <span>{dish.rating}</span>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-5 flex flex-col justify-between flex-1">
        <div>
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-base font-bold line-clamp-1" style={{ fontFamily: 'var(--font-heading)' }}>
              {dish.name}
            </h3>
            <span className="text-base font-extrabold shrink-0" style={{ color: 'var(--color-royal-gold)' }}>
              ₹{dish.price}
            </span>
          </div>

          {/* Description */}
          <p className="text-xs leading-relaxed mb-3 line-clamp-3 opacity-80">
            {dish.desc}
          </p>

          {/* Ingredients */}
          <p className="text-[10px] leading-relaxed line-clamp-2 opacity-60">
            <strong className="text-[var(--color-royal-gold)]">Ingredients: </strong> 
            {dish.ingredients}
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-4">
          <button
            onClick={() => addItem(dish)}
            className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-[10px] font-bold tracking-wider uppercase transition-all duration-300 border border-[var(--color-royal-gold)] hover:bg-[var(--color-royal-gold)] hover:text-black"
            style={{
              color: 'var(--color-royal-gold)',
            }}
          >
            <HiPlus className="w-3.5 h-3.5" />
            Add to Cart
          </button>
          
          <button
            onClick={handleOrderNow}
            className="py-2.5 rounded-lg text-[10px] font-bold tracking-wider uppercase transition-all duration-300 text-white"
            style={{
              background: 'linear-gradient(135deg, var(--color-deep-burgundy), var(--color-burgundy-light))',
            }}
          >
            Order Now
          </button>
        </div>
      </div>
    </motion.div>
  )
}
