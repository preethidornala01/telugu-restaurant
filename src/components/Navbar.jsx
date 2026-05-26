import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineShoppingBag, HiOutlineUser, HiOutlineSun, HiOutlineMoon, HiOutlineMenuAlt3, HiOutlineX } from 'react-icons/hi'
import { useTheme } from '../context/ThemeContext'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/menu', label: 'Menu' },
  { path: '/about', label: 'About' },
  { path: '/reservation', label: 'Reserve' },
  { path: '/contact', label: 'Contact' },
]

export default function Navbar({ onAuthClick }) {
  const { isDark, toggleTheme } = useTheme()
  const { totalItems, setIsOpen } = useCart()
  const { user, isAuthenticated, logout } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [location])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold"
               style={{ background: 'linear-gradient(135deg, var(--color-royal-gold), var(--color-deep-burgundy))', color: '#ffffff' }}>
            R
          </div>
          <div>
            <h1 className="text-xl font-black tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-heading)' }}>
              <span className="gold-text">Ruchulu</span>
            </h1>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className="relative text-xs font-semibold tracking-widest uppercase transition-colors duration-300"
              style={{
                fontFamily: 'var(--font-body)',
                color: location.pathname === link.path
                  ? 'var(--color-royal-gold)'
                  : isDark ? 'var(--color-ivory-white)' : 'var(--color-matte-black)',
              }}
            >
              {link.label}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 right-0 h-0.5"
                  style={{ background: 'linear-gradient(to right, var(--color-royal-gold), var(--color-gold-light))' }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className="p-2 rounded-full transition-colors duration-300 hover:bg-white/10" aria-label="Toggle theme">
            {isDark ? <HiOutlineSun className="w-5 h-5 text-[var(--color-royal-gold)]" /> : <HiOutlineMoon className="w-5 h-5 text-[var(--color-matte-black)]" />}
          </button>
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold tracking-widest uppercase hidden lg:inline" style={{ color: isDark ? '#ffffff' : 'var(--color-matte-black)' }}>
                Hi, {user.fullName?.split(' ')[0]}
              </span>
              <button 
                onClick={logout} 
                className="text-[9px] font-black tracking-widest uppercase border px-2.5 py-1 rounded transition-all hover:bg-white/5" 
                style={{ 
                  borderColor: 'rgba(212,175,55,0.4)', 
                  color: 'var(--color-royal-gold)' 
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <button onClick={onAuthClick} className="p-2 rounded-full transition-colors duration-300 hover:bg-white/10" aria-label="Login">
              <HiOutlineUser className="w-5 h-5" style={{ color: isDark ? '#ffffff' : 'var(--color-matte-black)' }} />
            </button>
          )}
          <button onClick={() => setIsOpen(true)} className="p-2 rounded-full transition-colors duration-300 hover:bg-white/10 relative" aria-label="Cart">
            <HiOutlineShoppingBag className="w-5 h-5" style={{ color: isDark ? '#ffffff' : 'var(--color-matte-black)' }} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center text-white" style={{ background: 'var(--color-deep-burgundy)' }}>
                {totalItems}
              </span>
            )}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2" aria-label="Menu" style={{ color: isDark ? '#ffffff' : 'var(--color-matte-black)' }}>
            {mobileOpen ? <HiOutlineX className="w-6 h-6" /> : <HiOutlineMenuAlt3 className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass mt-2 mx-4 rounded-xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-xs font-semibold tracking-widest uppercase py-2 border-b transition-colors"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: location.pathname === link.path ? 'var(--color-royal-gold)' : isDark ? 'var(--color-ivory-white)' : 'var(--color-matte-black)',
                    borderColor: isDark ? 'rgba(212,175,55,0.15)' : 'rgba(109,7,26,0.1)',
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
