import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineX, HiOutlineMail, HiOutlineLockClosed, HiOutlineUser } from 'react-icons/hi'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

export default function AuthModal({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true)
  const { isDark } = useTheme()
  const { login, register } = useAuth()

  // Form states
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const inputStyle = {
    background: isDark ? 'rgba(18, 18, 18, 0.6)' : 'rgba(255, 255, 255, 0.8)',
    border: `1px solid ${isDark ? 'rgba(212, 175, 55, 0.3)' : 'rgba(109, 7, 26, 0.2)'}`,
    color: isDark ? '#ffffff' : '#000000',
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (isLogin) {
        await login(email, password)
      } else {
        await register(fullName, email, password)
      }
      // Reset and close
      setFullName('')
      setEmail('')
      setPassword('')
      onClose()
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.error || 'Authentication failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const toggleMode = () => {
    setIsLogin(!isLogin)
    setError('')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-[80] backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[90] rounded-xl p-8 shadow-2xl border"
            style={{ 
              background: isDark ? 'var(--color-charcoal-dark)' : 'var(--color-ivory-white)', 
              color: isDark ? 'var(--color-ivory-white)' : 'var(--color-matte-black)',
              borderColor: isDark ? 'rgba(212, 175, 55, 0.2)' : 'rgba(109, 7, 26, 0.15)'
            }}
          >
            <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors">
              <HiOutlineX className="w-5 h-5" />
            </button>

            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>
                {isLogin ? 'Welcome Back' : 'Join Us'}
              </h2>
              <p className="text-xs uppercase tracking-wider font-semibold text-[var(--color-royal-gold)]" style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}>
                {isLogin ? 'Sign in to your account' : 'Create your credentials'}
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-lg border border-red-500/20 bg-red-500/10 text-red-500 text-xs font-semibold text-center">
                {error}
              </div>
            )}

            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="relative">
                  <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-40" />
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    required 
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--color-royal-gold)]" 
                    style={inputStyle} 
                  />
                </div>
              )}
              <div className="relative">
                <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-40" />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  required 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--color-royal-gold)]" 
                  style={inputStyle} 
                />
              </div>
              <div className="relative">
                <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-40" />
                <input 
                  type="password" 
                  placeholder="Password" 
                  required 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--color-royal-gold)]" 
                  style={inputStyle} 
                />
              </div>

              {isLogin && (
                <div className="text-right">
                  <a href="#" className="text-xs transition-colors hover:text-[var(--color-burgundy-light)] text-[var(--color-royal-gold)] font-medium">Forgot Password?</a>
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-premium w-full text-center mt-2 cursor-pointer disabled:opacity-50">
                {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-xs">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button onClick={toggleMode} className="font-bold transition-colors hover:text-[var(--color-burgundy-light)] text-[var(--color-royal-gold)] bg-transparent border-none cursor-pointer">
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
