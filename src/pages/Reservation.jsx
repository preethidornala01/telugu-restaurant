import { useState } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import { useTheme } from '../context/ThemeContext'
import { reservationAPI } from '../services/api'

export default function Reservation() {
  const { isDark } = useTheme()
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', date: '', time: '', guests: '2'
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await reservationAPI.create(formData)
      setSubmitted(true)
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.error || 'Unable to book your table. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    background: 'rgba(18, 18, 18, 0.4)',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    color: '#ffffff',
    textAlign: 'center',
  }

  return (
    <PageTransition>
      {/* Background Image Wrapper */}
      <section 
        className="min-h-screen relative flex items-center justify-center py-24 px-6 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.75)), url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80')`,
        }}
      >
        {/* Backdrop blur effect for the entire background */}
        <div className="absolute inset-0 backdrop-blur-[6px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-xl flex justify-center items-center">
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }}
              className="w-full text-center p-8 md:p-12 rounded-2xl glass border border-[var(--color-royal-gold)] shadow-2xl"
            >
              <span className="text-6xl block mb-6 animate-bounce">🏛️</span>
              <h2 className="text-2xl font-bold mb-3 tracking-widest text-[var(--color-royal-gold)]" style={{ fontFamily: 'var(--font-heading)' }}>
                Reservation Confirmed
              </h2>
              <p className="text-sm mb-4 text-[#F8F4E3]">
                Thank you, <strong>{formData.name}</strong>. A premium table for <strong>{formData.guests}</strong> guests has been reserved for you.
              </p>
              <p className="text-lg font-semibold mb-6 text-[var(--color-royal-gold)]" style={{ fontFamily: 'var(--font-heading)' }}>
                {formData.date} at {formData.time}
              </p>
              <p className="text-xs text-[#F8F4E3]/60">
                A luxury reservation voucher has been sent to {formData.email}
              </p>
              <button 
                onClick={() => setSubmitted(false)} 
                className="btn-premium mt-8"
              >
                Reserve Another Table
              </button>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 40 }} 
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full p-8 md:p-12 rounded-2xl glass border border-[var(--color-royal-gold)] shadow-2xl flex flex-col items-center justify-center text-center"
            >
              {/* Heading */}
              <div className="ornament-divider mb-4">
                <span className="text-[var(--color-royal-gold)] text-xl">✦</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-widest mb-2 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                TASTES OF <span className="gold-text">LUXURY</span>
              </h1>
              <p className="text-xs md:text-sm tracking-widest uppercase mb-8 text-[var(--color-royal-gold)]" style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}>
                Secure your dining experience at Ruchulu
              </p>

              {error && (
                <div className="mb-4 p-3 rounded-lg border border-red-500/20 bg-red-500/10 text-red-500 text-xs font-semibold text-center w-full max-w-sm">
                  {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
                <div className="flex flex-col items-center w-full">
                  <label className="text-[10px] font-bold tracking-widest uppercase mb-1.5 text-[var(--color-royal-gold)]">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Enter your name"
                    className="w-full max-w-sm px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)] transition-all" 
                    style={inputStyle}
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})} 
                  />
                </div>

                <div className="flex flex-col items-center w-full">
                  <label className="text-[10px] font-bold tracking-widest uppercase mb-1.5 text-[var(--color-royal-gold)]">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="Enter your email"
                    className="w-full max-w-sm px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)] transition-all" 
                    style={inputStyle}
                    value={formData.email} 
                    onChange={e => setFormData({...formData, email: e.target.value})} 
                  />
                </div>

                <div className="flex flex-col items-center w-full">
                  <label className="text-[10px] font-bold tracking-widest uppercase mb-1.5 text-[var(--color-royal-gold)]">Phone Number</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="Enter phone number"
                    className="w-full max-w-sm px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)] transition-all" 
                    style={inputStyle}
                    value={formData.phone} 
                    onChange={e => setFormData({...formData, phone: e.target.value})} 
                  />
                </div>

                <div className="flex flex-col items-center w-full">
                  <label className="text-[10px] font-bold tracking-widest uppercase mb-1.5 text-[var(--color-royal-gold)]">Date of Dining</label>
                  <input 
                    type="date" 
                    required 
                    className="w-full max-w-sm px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)] transition-all" 
                    style={inputStyle}
                    value={formData.date} 
                    onChange={e => setFormData({...formData, date: e.target.value})} 
                  />
                </div>

                <div className="flex flex-col items-center w-full">
                  <label className="text-[10px] font-bold tracking-widest uppercase mb-1.5 text-[var(--color-royal-gold)]">Time Slot</label>
                  <input 
                    type="time" 
                    required 
                    className="w-full max-w-sm px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)] transition-all" 
                    style={inputStyle}
                    value={formData.time} 
                    onChange={e => setFormData({...formData, time: e.target.value})} 
                  />
                </div>

                <div className="flex flex-col items-center w-full">
                  <label className="text-[10px] font-bold tracking-widest uppercase mb-1.5 text-[var(--color-royal-gold)]">Number of Guests</label>
                  <select 
                    className="w-full max-w-sm px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)] transition-all appearance-none cursor-pointer" 
                    style={inputStyle}
                    value={formData.guests} 
                    onChange={e => setFormData({...formData, guests: e.target.value})}
                  >
                    {[1,2,3,4,5,6,7,8,9,10].map(n => (
                      <option key={n} value={n} className="bg-black text-white">{n} Guest{n > 1 ? 's' : ''}</option>
                    ))}
                    <option value="12+ (Private Banquet)" className="bg-black text-white">12+ Guests</option>
                  </select>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="btn-premium w-full max-w-sm mt-4 text-center disabled:opacity-50 cursor-pointer"
                >
                  {loading ? 'Confirming...' : 'Reserve Table'}
                </button>
              </form>
            </motion.div>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
