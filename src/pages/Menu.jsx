import { useState, useMemo, useEffect } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineSearch, HiOutlineFilter } from 'react-icons/hi'
import PageTransition from '../components/PageTransition'
import DishCard from '../components/DishCard'
import { useTheme } from '../context/ThemeContext'
import localMenuData, { stateNames } from '../data/menuData'
import { menuAPI } from '../services/api'

export default function Menu() {
  const { isDark } = useTheme()
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [filter, setFilter] = useState('all') // all, veg, nonveg
  const [menuItems, setMenuItems] = useState(localMenuData)

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await menuAPI.getMenu()
        if (res.data && res.data.length > 0) {
          // Reconstruct into grouped state category array
          const categories = ['Andhra Pradesh Specials', 'Telangana Specials', 'Premium Drinks']
          const formatted = categories.map(cat => ({
            state: cat,
            dishes: res.data.filter(item => item.category === cat)
          }))
          setMenuItems(formatted)
        }
      } catch (err) {
        console.error('Failed to fetch dynamic menu, using local fallback:', err)
      }
    }
    fetchMenu()
  }, [])

  const filteredDishes = useMemo(() => {
    let dishes = []
    const categories = selectedCategory === 'All' ? menuItems : menuItems.filter(s => s.state === selectedCategory)
    categories.forEach(c => {
      c.dishes.forEach(d => {
        dishes.push({ ...d, stateName: c.state })
      })
    })
    if (search) {
      const q = search.toLowerCase()
      dishes = dishes.filter(d => d.name.toLowerCase().includes(q) || d.stateName.toLowerCase().includes(q) || d.ingredients.toLowerCase().includes(q))
    }
    if (filter === 'veg') dishes = dishes.filter(d => d.veg)
    if (filter === 'nonveg') dishes = dishes.filter(d => !d.veg)
    return dishes
  }, [menuItems, search, selectedCategory, filter])

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section className="pt-32 pb-16 px-6 text-center relative" style={{
        background: isDark
          ? 'linear-gradient(135deg, var(--color-matte-black) 0%, var(--color-burgundy-dark) 100%)'
          : 'linear-gradient(135deg, var(--color-ivory-white) 0%, var(--color-gold-light) 100%)',
      }}>
        <div className="absolute inset-0 mandala-bg" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)', color: isDark ? '#ffffff' : 'var(--color-matte-black)' }}>
            THE ROYAL <span className="gold-text">MENU</span>
          </h1>
          <p className="text-xs uppercase tracking-widest font-semibold text-[var(--color-royal-gold)]" style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}>
            Discover authentic flavors from Andhra & Telangana
          </p>

          {/* Search */}
          <div className="relative max-w-xl mx-auto mt-8">
            <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-royal-gold)]" />
            <input
              type="text"
              placeholder="Search by dish name, category, or ingredients..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)] transition-all"
              style={{
                background: isDark ? 'rgba(15, 15, 15, 0.7)' : 'rgba(255, 255, 255, 0.8)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                color: isDark ? '#ffffff' : '#000000',
                backdropFilter: 'blur(10px)',
              }}
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-6 sticky top-16 z-30" style={{
        background: isDark ? 'var(--color-matte-black)' : 'var(--color-ivory-white)',
        borderBottom: `1px solid ${isDark ? 'rgba(212,175,55,0.15)' : 'rgba(109,7,26,0.1)'}`,
      }}>
        <div className="max-w-7xl mx-auto">
          {/* Veg/Non-veg filters */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <HiOutlineFilter className="w-4 h-4 text-[var(--color-royal-gold)]" />
            {[
              { key: 'all', label: 'All' },
              { key: 'veg', label: '🟢 Vegetarian' },
              { key: 'nonveg', label: '🔴 Non-Vegetarian' },
            ].map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className="px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300"
                style={{
                  background: filter === f.key
                    ? 'linear-gradient(135deg, var(--color-royal-gold), var(--color-deep-burgundy))'
                    : isDark ? 'rgba(15, 15, 15, 0.5)' : 'rgba(255, 255, 255, 0.8)',
                  color: filter === f.key ? '#ffffff' : isDark ? 'var(--color-ivory-white)' : 'var(--color-matte-black)',
                  border: `1px solid ${filter === f.key ? 'transparent' : isDark ? 'rgba(212, 175, 55, 0.3)' : 'rgba(109, 7, 26, 0.2)'}`,
                }}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Category filter pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin" style={{ scrollbarWidth: 'thin' }}>
            <button
              onClick={() => setSelectedCategory('All')}
              className="px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap tracking-wider transition-all duration-300 shrink-0"
              style={{
                background: selectedCategory === 'All'
                  ? 'linear-gradient(135deg, var(--color-royal-gold), var(--color-deep-burgundy))'
                  : isDark ? 'rgba(15, 15, 15, 0.5)' : 'rgba(255, 255, 255, 0.8)',
                color: selectedCategory === 'All' ? '#ffffff' : isDark ? 'var(--color-ivory-white)' : 'var(--color-matte-black)',
                border: `1px solid ${selectedCategory === 'All' ? 'transparent' : isDark ? 'rgba(212, 175, 55, 0.3)' : 'rgba(109, 7, 26, 0.2)'}`,
              }}
            >
              All Categories
            </button>
            {stateNames.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className="px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap tracking-wider transition-all duration-300 shrink-0"
                style={{
                  background: selectedCategory === category
                    ? 'linear-gradient(135deg, var(--color-royal-gold), var(--color-deep-burgundy))'
                    : isDark ? 'rgba(15, 15, 15, 0.5)' : 'rgba(255, 255, 255, 0.8)',
                  color: selectedCategory === category ? '#ffffff' : isDark ? 'var(--color-ivory-white)' : 'var(--color-matte-black)',
                  border: `1px solid ${selectedCategory === category ? 'transparent' : isDark ? 'rgba(212, 175, 55, 0.3)' : 'rgba(109, 7, 26, 0.2)'}`,
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12 px-6" style={{ background: isDark ? 'var(--color-matte-black)' : 'var(--color-ivory-white)' }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-sm mb-8 opacity-80">
            Showing <strong className="text-[var(--color-royal-gold)]">{filteredDishes.length}</strong> delicacies
            {selectedCategory !== 'All' && <> in <strong className="text-[var(--color-royal-gold)]">{selectedCategory}</strong></>}
          </p>

          {filteredDishes.length === 0 ? (
            <div className="text-center py-20">
              <span className="text-5xl mb-4 block">🍽️</span>
              <p className="text-lg font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>No dishes found</p>
              <p className="text-sm mt-2 opacity-65">Try a different search query or category selection</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredDishes.map((dish, i) => (
                <DishCard key={dish.id} dish={dish} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
