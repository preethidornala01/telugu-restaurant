import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineX, HiPlus, HiMinus, HiOutlineTrash } from 'react-icons/hi'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { orderAPI } from '../services/api'

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQty, totalPrice, clearCart } = useCart()
  const { isDark } = useTheme()
  const { isAuthenticated } = useAuth()
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handlePlaceOrder = async () => {
    if (!isAuthenticated) {
      alert('Please sign in to place your order!')
      return
    }
    
    setLoading(true)
    setError('')
    try {
      const totalAmount = totalPrice * 1.05
      await orderAPI.createOrder(items, totalAmount)
      setSuccess(true)
      setTimeout(() => {
        clearCart()
        setIsOpen(false)
        setSuccess(false)
      }, 2000)
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.error || 'Unable to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md z-[70] flex flex-col border-l"
            style={{ 
              background: isDark ? 'var(--color-charcoal-dark)' : 'var(--color-ivory-white)', 
              color: isDark ? 'var(--color-ivory-white)' : 'var(--color-matte-black)',
              borderColor: isDark ? 'rgba(212,175,55,0.2)' : 'rgba(109,7,26,0.15)'
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6" style={{ borderBottom: `1px solid ${isDark ? 'rgba(212,175,55,0.2)' : 'rgba(109,7,26,0.15)'}` }}>
              <h2 className="text-xl font-bold uppercase tracking-wider" style={{ fontFamily: 'var(--font-heading)' }}>Your Order</h2>
              <button onClick={() => setIsOpen(false)} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {success ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <span className="text-5xl animate-bounce">🎉</span>
                  <h3 className="text-lg font-bold text-[var(--color-royal-gold)] uppercase tracking-widest">Order Placed!</h3>
                  <p className="text-xs">Your royal feast is being prepared with pure love and Guntur spices.</p>
                </div>
              ) : items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 opacity-50">
                  <span className="text-5xl">🍽️</span>
                  <p className="text-sm">Your cart is empty</p>
                  <p className="text-xs" style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}>Explore our menu to add dishes</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {error && (
                    <div className="p-3 rounded bg-red-500/10 border border-red-500/20 text-red-500 text-xs text-center font-semibold">
                      {error}
                    </div>
                  )}

                  {items.map(item => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 100 }}
                      className="flex items-center gap-4 p-4 rounded-xl border"
                      style={{ 
                        background: isDark ? 'var(--color-matte-black)' : '#ffffff',
                        borderColor: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(109,7,26,0.06)'
                      }}
                    >
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold">{item.name}</h4>
                        <p className="text-xs mt-1 font-bold text-[var(--color-royal-gold)]">₹{item.price}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-7 h-7 rounded-full flex items-center justify-center border" style={{ borderColor: 'var(--color-royal-gold)', color: 'var(--color-royal-gold)' }}>
                          <HiMinus className="w-3 h-3" />
                        </button>
                        <span className="text-sm w-6 text-center font-medium">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-7 h-7 rounded-full flex items-center justify-center text-white" style={{ background: 'var(--color-deep-burgundy)' }}>
                          <HiPlus className="w-3 h-3" />
                        </button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="p-1.5 rounded-full hover:bg-red-500/10 transition-colors" style={{ color: 'var(--color-deep-burgundy)' }}>
                        <HiOutlineTrash className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {!success && items.length > 0 && (
              <div className="p-6" style={{ borderTop: `1px solid ${isDark ? 'rgba(212,175,55,0.2)' : 'rgba(109,7,26,0.15)'}` }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Subtotal</span>
                  <span className="text-sm font-medium">₹{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm">Tax (5%)</span>
                  <span className="text-sm font-medium">₹{(totalPrice * 0.05).toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between mb-6 pt-3" style={{ borderTop: `1px solid ${isDark ? 'rgba(212,175,55,0.2)' : 'rgba(109,7,26,0.15)'}` }}>
                  <span className="font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>Total</span>
                  <span className="text-lg font-bold gold-text">₹{(totalPrice * 1.05).toFixed(2)}</span>
                </div>
                <button 
                  onClick={handlePlaceOrder} 
                  disabled={loading}
                  className="btn-premium w-full text-center disabled:opacity-50 cursor-pointer"
                >
                  {loading ? 'Placing Order...' : 'Place Order'}
                </button>
                <button onClick={clearCart} className="w-full text-center text-xs mt-3 py-2 opacity-50 hover:opacity-100 transition-opacity">Clear Cart</button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
