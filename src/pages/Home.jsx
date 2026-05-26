import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiStar, HiOutlineArrowRight, HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { FaQuoteLeft } from 'react-icons/fa'
import PageTransition from '../components/PageTransition'
import SectionHeader from '../components/SectionHeader'
import DishCard from '../components/DishCard'
import { useTheme } from '../context/ThemeContext'
import menuData, { featuredDishes, chefSpecials, testimonials } from '../data/menuData'
import { useState, useEffect } from 'react'

const galleryImages = [
  { url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80', title: 'Hyderabadi Dum Biryani' },
  { url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80', title: 'Gongura Chicken Curry' },
  { url: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80', title: 'Andhra Chicken Biryani' },
  { url: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80', title: 'Crispy Pesarattu Crepe' },
  { url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80', title: 'Royal Telugu Thali' },
  { url: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80', title: 'Slow Cooked Mutton Haleem' }
]

function ElegantShape({
  className,
  delay = 0,
  width = 400,
  height = 100,
  rotate = 0,
  gradient = "from-white/[0.08]",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -100, rotate: rotate - 15 }}
      animate={{ opacity: 1, y: 0, rotate: rotate }}
      transition={{
        duration: 2.2,
        delay,
        ease: [0.23, 0.86, 0.39, 0.96],
        opacity: { duration: 1.2 },
      }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{
          duration: 10 + Math.random() * 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ width, height }}
        className="relative"
      >
        <div
          className={`absolute inset-0 rounded-full bg-gradient-to-r to-transparent ${gradient} backdrop-blur-[3px] border-2 border-white/[0.1] shadow-2xl`}
        />
      </motion.div>
    </motion.div>
  )
}

function FloatingFoodCard({ url, name, className, delay = 0, sizeClass = "w-20 h-20 md:w-28 md:h-28" }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.75, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 1.6,
        delay,
        ease: [0.16, 1, 0.3, 1]
      }}
      className={`absolute z-20 group pointer-events-auto ${className}`}
    >
      <motion.div
        animate={{
          y: [0, -12, 0],
          x: [0, 6, 0],
          rotate: [0, 2, -2, 0]
        }}
        transition={{
          duration: 7 + Math.random() * 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="relative"
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[var(--color-royal-gold)]/20 to-[var(--color-deep-burgundy)]/30 blur-lg opacity-85 group-hover:scale-125 transition-transform duration-500" />
        <div className="relative rounded-full p-[2px] backdrop-blur-md shadow-2xl transition-all duration-500 group-hover:scale-105"
             style={{
               background: 'linear-gradient(135deg, rgba(214, 175, 55, 0.5), rgba(139, 0, 0, 0.4))'
             }}>
          <div className="rounded-full overflow-hidden aspect-square border border-white/10 bg-black/40" style={{ width: 'fit-content' }}>
            <img
              src={url}
              alt={name}
              className={`${sizeClass} object-cover`}
              loading="lazy"
            />
          </div>
        </div>
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-black/90 border border-[var(--color-royal-gold)]/50 text-[10px] font-bold text-white px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-lg z-30">
          {name}
        </div>
      </motion.div>
    </motion.div>
  )
}

function HeroSection() {
  const { isDark } = useTheme()

  // Generate glowing particles
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10
  }))

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: '#0F0F0F' }}>
      {/* Background Mandala overlay */}
      <div className="absolute inset-0 mandala-bg opacity-[0.06] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(212, 175, 55, 0.05) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Shapes Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <ElegantShape
          delay={0.2}
          width={580}
          height={140}
          rotate={15}
          gradient="from-[var(--color-deep-burgundy)]/[0.12]"
          className="left-[-10%] top-[8%]"
        />
        <ElegantShape
          delay={0.4}
          width={480}
          height={120}
          rotate={-12}
          gradient="from-[var(--color-royal-gold)]/[0.1]"
          className="right-[-8%] top-[20%]"
        />
        <ElegantShape
          delay={0.6}
          width={420}
          height={100}
          rotate={-8}
          gradient="from-[var(--color-deep-burgundy)]/[0.08]"
          className="left-[12%] bottom-[12%]"
        />
        <ElegantShape
          delay={0.8}
          width={500}
          height={125}
          rotate={18}
          gradient="from-[var(--color-royal-gold)]/[0.09]"
          className="right-[10%] bottom-[5%]"
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map(p => (
          <motion.div
            key={p.id}
            initial={{ y: '110vh', x: `${p.x}vw`, opacity: 0.1 }}
            animate={{
              y: '-10vh',
              x: [`${p.x}vw`, `${p.x + (Math.random() * 10 - 5)}vw`, `${p.x}vw`],
              opacity: [0.1, 0.6, 0.1]
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: Math.random() > 0.5 ? 'var(--color-royal-gold)' : 'var(--color-deep-burgundy)',
              filter: 'blur(1px)'
            }}
          />
        ))}
      </div>

      {/* Floating Premium Food Images */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-10">
        {/* Card 1: Hyderabadi Dum Biryani */}
        <FloatingFoodCard
          url="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80"
          name="Hyderabadi Dum Biryani"
          className="left-[6%] top-[24%] sm:left-[10%] sm:top-[22%]"
          delay={0.3}
          sizeClass="w-20 h-20 md:w-28 md:h-28"
        />
        {/* Card 2: Gongura Chicken */}
        <FloatingFoodCard
          url="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=400&q=80"
          name="Gongura Chicken"
          className="right-[6%] top-[28%] sm:right-[8%] sm:top-[24%]"
          delay={0.5}
          sizeClass="w-22 h-22 md:w-30 md:h-30"
        />
        {/* Card 3: Kodi Vepudu */}
        <FloatingFoodCard
          url="https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80"
          name="Kodi Vepudu"
          className="left-[4%] bottom-[20%] hidden md:block"
          delay={0.7}
          sizeClass="w-24 h-24 md:w-30 md:h-30"
        />
        {/* Card 4: Pesarattu */}
        <FloatingFoodCard
          url="https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=400&q=80"
          name="Pesarattu"
          className="right-[5%] bottom-[22%] hidden md:block"
          delay={0.9}
          sizeClass="w-20 h-20 md:w-26 md:h-26"
        />
        {/* Card 5: Andhra Meals */}
        <FloatingFoodCard
          url="https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=400&q=80"
          name="Andhra Meals"
          className="left-[22%] top-[8%] hidden lg:block"
          delay={1.1}
          sizeClass="w-24 h-24"
        />
        {/* Card 6: Telangana Thali */}
        <FloatingFoodCard
          url="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=80"
          name="Telangana Thali"
          className="right-[24%] bottom-[8%] hidden lg:block"
          delay={1.3}
          sizeClass="w-26 h-26"
        />
        {/* Card 7: Virgin Mojito */}
        <FloatingFoodCard
          url="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80"
          name="Virgin Mojito"
          className="right-[28%] top-[12%] hidden xl:block"
          delay={1.5}
          sizeClass="w-20 h-20"
        />
        {/* Card 8: Panakam */}
        <FloatingFoodCard
          url="https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=400&q=80"
          name="Panakam"
          className="left-[26%] bottom-[12%] hidden xl:block"
          delay={1.7}
          sizeClass="w-20 h-20"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.1 }}
        >
          <div className="ornament-divider mb-6">
            <span className="text-[var(--color-royal-gold)] text-2xl">✦</span>
          </div>

          <motion.p
            className="text-xs md:text-sm tracking-[0.5em] uppercase mb-6 font-bold text-[var(--color-royal-gold)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Ruchulu Fine Dining
          </motion.p>

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight tracking-wider text-[#F8F8F8] drop-shadow-lg"
            style={{ fontFamily: 'var(--font-heading)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Authentic Flavors of
            <br />
            <span className="gold-text">Andhra & Telangana</span>
          </motion.h1>

          <motion.p
            className="text-sm md:text-lg mb-12 max-w-2xl mx-auto text-[#F8F8F8]/90 leading-relaxed font-light px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Experience the rich culinary heritage of Telugu cuisine, from spicy Andhra specialties to royal Telangana delicacies, crafted with tradition and served with elegance.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-5"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Link to="/menu" className="btn-premium px-8 py-3.5 tracking-wider uppercase font-semibold text-xs rounded transition-transform hover:scale-105 select-none">
              Explore Menu
            </Link>
            <Link to="/reservation" className="btn-outline px-8 py-3.5 tracking-wider uppercase font-semibold text-xs rounded border border-white/20 hover:border-[var(--color-royal-gold)] transition-all select-none" style={{ color: '#F8F8F8' }}>
              Reserve a Table
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Luxury Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 select-none pointer-events-none">
        <span className="text-[9px] uppercase tracking-[0.3em] text-[var(--color-royal-gold)]/80">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[var(--color-royal-gold)] to-transparent" />
      </div>
    </section>
  )
}

function FeaturedSection() {
  const { isDark } = useTheme()
  return (
    <section className="py-24 px-6 relative" style={{ background: isDark ? 'var(--color-matte-black)' : '#ffffff' }}>
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          title="Signature Delicacies"
          subtitle="Curated fine-dining options displaying rich Telugu heritage"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDishes.map((dish, i) => (
            <DishCard key={dish.id} dish={dish} index={i} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/menu" className="btn-outline inline-flex items-center gap-2">
            View Complete Menu <HiOutlineArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}

function ChefRecommendationSection() {
  const { isDark } = useTheme()
  return (
    <section 
      className="py-24 px-6 relative bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 15, 15, 0.85), rgba(15, 15, 15, 0.95)), url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80')`,
      }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader title="Maestro's Recommendations" subtitle="Our culinary team's hand-selected regional recipes" light />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {chefSpecials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col sm:flex-row gap-5 p-6 rounded-xl glass border border-[var(--color-royal-gold)]/20"
            >
              <div className="w-full sm:w-28 h-28 rounded-lg overflow-hidden shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="text-base font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>{item.name}</h3>
                    <span className="text-sm font-bold text-[var(--color-royal-gold)]">₹{item.price}</span>
                  </div>
                  <p className="text-xs text-white/70 mb-3 leading-relaxed">{item.desc}</p>
                </div>
                <p className="text-xs italic text-[var(--color-royal-gold)] border-t border-[var(--color-royal-gold)]/10 pt-2" style={{ fontFamily: 'var(--font-accent)' }}>
                  "{item.chefNote}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialsCarousel() {
  const { isDark } = useTheme()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const next = () => setIndex(prev => (prev + 1) % testimonials.length)
  const prev = () => setIndex(prev => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: isDark ? 'var(--color-charcoal-dark)' : '#ffffff' }}>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <SectionHeader title="Guest Reflections" subtitle="What our distinguished diners say about their experiences" />
        
        <div className="h-64 relative flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center p-6"
            >
              <FaQuoteLeft className="w-10 h-10 mb-6 opacity-25 text-[var(--color-royal-gold)]" />
              <div className="flex gap-1 mb-4 justify-center">
                {[...Array(testimonials[index].rating)].map((_, s) => (
                  <HiStar key={s} className="w-5 h-5 fill-[var(--color-royal-gold)] text-[var(--color-royal-gold)]" />
                ))}
              </div>
              <p className="text-lg md:text-xl font-medium leading-relaxed max-w-2xl mb-6 text-white" style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}>
                "{testimonials[index].text}"
              </p>
              <div>
                <p className="text-sm font-semibold tracking-wider uppercase text-white">
                  {testimonials[index].name}
                </p>
                <p className="text-xs text-[var(--color-royal-gold)] font-medium mt-1">
                  Dined in {testimonials[index].location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button 
            onClick={prev} 
            className="p-2.5 rounded-full border border-[var(--color-royal-gold)] text-[var(--color-royal-gold)] hover:bg-[var(--color-royal-gold)] hover:text-black transition-all"
            aria-label="Previous review"
          >
            <HiChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={next} 
            className="p-2.5 rounded-full border border-[var(--color-royal-gold)] text-[var(--color-royal-gold)] hover:bg-[var(--color-royal-gold)] hover:text-black transition-all"
            aria-label="Next review"
          >
            <HiChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}

function CenteredReservationCTA() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: '2' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputStyle = {
    background: 'rgba(15, 15, 15, 0.6)',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    color: '#ffffff',
    textAlign: 'center',
  }

  return (
    <section 
      className="py-24 px-6 relative bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 15, 15, 0.7), rgba(15, 15, 15, 0.8)), url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80')`,
      }}
    >
      <div className="absolute inset-0 backdrop-blur-[6px] z-0" />

      <div className="max-w-xl mx-auto relative z-10 flex justify-center items-center">
        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="w-full text-center p-8 md:p-12 rounded-2xl glass border border-[var(--color-royal-gold)] shadow-2xl"
          >
            <span className="text-5xl mb-4 block">🎉</span>
            <h3 className="text-xl font-bold mb-2 text-white" style={{ fontFamily: 'var(--font-heading)' }}>Table Booked!</h3>
            <p className="text-sm text-[var(--color-ivory-white)]">We look forward to hosting you on {formData.date} at {formData.time}.</p>
            <button onClick={() => setSubmitted(false)} className="btn-premium mt-6">Book Another</button>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full p-8 md:p-12 rounded-2xl glass border border-[var(--color-royal-gold)] shadow-2xl flex flex-col items-center justify-center text-center"
          >
            <div className="ornament-divider mb-4">
              <span className="text-[var(--color-royal-gold)] text-xl">✦</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-widest mb-2 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
              RESERVE A <span className="gold-text">TABLE</span>
            </h2>
            <p className="text-xs uppercase tracking-widest mb-8 text-[var(--color-royal-gold)] font-semibold" style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}>
              Where Tradition Meets Modern Dining
            </p>

            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
              <div className="flex flex-col items-center w-full">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  required 
                  className="w-full max-w-sm px-4 py-3 rounded-lg text-xs outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)]"
                  style={inputStyle}
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})} 
                />
              </div>

              <div className="flex flex-col items-center w-full">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  required 
                  className="w-full max-w-sm px-4 py-3 rounded-lg text-xs outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)]"
                  style={inputStyle}
                  value={formData.email} 
                  onChange={e => setFormData({...formData, email: e.target.value})} 
                />
              </div>

              <div className="flex flex-col items-center w-full">
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  required 
                  className="w-full max-w-sm px-4 py-3 rounded-lg text-xs outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)]"
                  style={inputStyle}
                  value={formData.phone} 
                  onChange={e => setFormData({...formData, phone: e.target.value})} 
                />
              </div>

              <div className="flex flex-col items-center w-full">
                <input 
                  type="date" 
                  required 
                  className="w-full max-w-sm px-4 py-3 rounded-lg text-xs outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)]"
                  style={inputStyle}
                  value={formData.date} 
                  onChange={e => setFormData({...formData, date: e.target.value})} 
                />
              </div>

              <div className="flex flex-col items-center w-full">
                <input 
                  type="time" 
                  required 
                  className="w-full max-w-sm px-4 py-3 rounded-lg text-xs outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)]"
                  style={inputStyle}
                  value={formData.time} 
                  onChange={e => setFormData({...formData, time: e.target.value})} 
                />
              </div>

              <div className="flex flex-col items-center w-full">
                <select 
                  className="w-full max-w-sm px-4 py-3 rounded-lg text-xs outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)] cursor-pointer"
                  style={inputStyle}
                  value={formData.guests} 
                  onChange={e => setFormData({...formData, guests: e.target.value})}
                >
                  {[1,2,3,4,5,6,7,8].map(n => (
                    <option key={n} value={n} className="bg-black text-white">{n} Guest{n > 1 ? 's' : ''}</option>
                  ))}
                  <option value="9+" className="bg-black text-white">9+ Guests</option>
                </select>
              </div>

              <button type="submit" className="btn-premium w-full max-w-sm mt-4 text-center">Reserve Table</button>
            </form>
          </motion.div>
        )}
      </div>
    </section>
  )
}

function GallerySection() {
  const { isDark } = useTheme()
  return (
    <section className="py-24 px-6" style={{ background: isDark ? 'var(--color-matte-black)' : '#ffffff' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="The Grand Gallery" subtitle="A visual journey of premium Telugu gastronomy" />
        <div className="masonry-grid">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              className="masonry-item group cursor-pointer relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative overflow-hidden rounded-xl h-64 md:h-80">
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <span className="text-[10px] tracking-widest uppercase text-[var(--color-royal-gold)] font-bold">Gastronomy</span>
                    <h4 className="text-white text-base font-bold mt-1" style={{ fontFamily: 'var(--font-heading)' }}>{img.title}</h4>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <PageTransition>
      <HeroSection />
      <FeaturedSection />
      <ChefRecommendationSection />
      <TestimonialsCarousel />
      <CenteredReservationCTA />
      <GallerySection />
    </PageTransition>
  )
}
