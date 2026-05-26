import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlinePhone, HiOutlineMail, HiOutlineLocationMarker, HiOutlineClock } from 'react-icons/hi'
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from 'react-icons/fa'
import PageTransition from '../components/PageTransition'
import { useTheme } from '../context/ThemeContext'

const contactInfo = [
  { icon: HiOutlineLocationMarker, label: 'Visit Us', value: '42 Road No. 36, Jubilee Hills, Hyderabad — 500033', color: 'var(--color-royal-gold)' },
  { icon: HiOutlinePhone, label: 'Call Us', value: '+91 40 2345 6789', color: 'var(--color-burgundy-light)' },
  { icon: HiOutlineMail, label: 'Email Us', value: 'hello@ruchulu.com', color: 'var(--color-royal-gold)' },
  { icon: HiOutlineClock, label: 'Hours', value: 'Mon-Fri: 12-11pm | Sat: 11am-12am | Sun: 11am-10pm', color: 'var(--color-burgundy-light)' },
]

export default function Contact() {
  const { isDark } = useTheme()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const inputStyle = {
    background: isDark ? 'rgba(18, 18, 18, 0.6)' : 'rgba(255, 255, 255, 0.8)',
    border: `1px solid ${isDark ? 'rgba(212, 175, 55, 0.3)' : 'rgba(109, 7, 26, 0.2)'}`,
    color: isDark ? '#ffffff' : '#000000',
  }

  return (
    <PageTransition>
      <section className="pt-32 pb-16 px-6 text-center relative" style={{
        background: isDark
          ? 'linear-gradient(135deg, var(--color-matte-black) 0%, var(--color-burgundy-dark) 100%)'
          : 'linear-gradient(135deg, var(--color-ivory-white) 0%, var(--color-gold-light) 100%)',
      }}>
        <div className="absolute inset-0 mandala-bg" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)', color: isDark ? '#ffffff' : 'var(--color-matte-black)' }}>
            Get in <span className="gold-text">Touch</span>
          </h1>
          <p className="text-sm font-semibold tracking-wider uppercase text-[var(--color-royal-gold)]" style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}>
            We'd love to host you or answer your inquiries
          </p>
        </div>
      </section>

      <section className="py-20 px-6" style={{ background: isDark ? 'var(--color-matte-black)' : 'var(--color-ivory-white)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold mb-8 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>
              Contact <span className="gold-text">Information</span>
            </h2>
            <div className="flex flex-col gap-6 mb-10">
              {contactInfo.map((c, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 p-5 rounded-xl border" 
                  style={{ 
                    background: isDark ? 'var(--color-charcoal-dark)' : '#ffffff', 
                    borderColor: isDark ? 'rgba(212, 175, 55, 0.15)' : 'rgba(109, 7, 26, 0.1)'
                  }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: `rgba(212, 175, 55, 0.15)` }}>
                    <c.icon className="w-5 h-5" style={{ color: 'var(--color-royal-gold)' }} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold tracking-wider uppercase mb-1" style={{ color: 'var(--color-royal-gold)' }}>{c.label}</h4>
                    <p className="text-sm opacity-80">{c.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social */}
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4" style={{ color: 'var(--color-royal-gold)' }}>Follow Us</h3>
            <div className="flex gap-3">
              {[FaInstagram, FaFacebookF, FaTwitter, FaYoutube].map((Icon, i) => (
                <a key={i} href="#" className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 border"
                  style={{ 
                    background: isDark ? 'var(--color-charcoal-dark)' : '#ffffff', 
                    borderColor: isDark ? 'rgba(212, 175, 55, 0.15)' : 'rgba(109, 7, 26, 0.1)',
                    color: 'var(--color-royal-gold)' 
                  }}>
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div>
            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="text-center p-16 rounded-2xl h-full flex flex-col items-center justify-center border"
                style={{ 
                  background: isDark ? 'var(--color-charcoal-dark)' : '#ffffff', 
                  borderColor: isDark ? 'rgba(212, 175, 55, 0.15)' : 'rgba(109, 7, 26, 0.1)'
                }}>
                <span className="text-5xl mb-4">💌</span>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Message Sent!</h3>
                <p className="text-sm opacity-70">We will get back to you shortly.</p>
                <button onClick={() => setSent(false)} className="btn-outline mt-6">Send Another</button>
              </motion.div>
            ) : (
              <motion.form initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                onSubmit={e => { e.preventDefault(); setSent(true) }}
                className="p-8 rounded-2xl flex flex-col gap-5 border"
                style={{ 
                  background: isDark ? 'var(--color-charcoal-dark)' : '#ffffff', 
                  borderColor: isDark ? 'rgba(212, 175, 55, 0.15)' : 'rgba(109, 7, 26, 0.1)', 
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)' 
                }}>
                <h2 className="text-2xl font-bold mb-2 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>
                  Send a <span className="gold-text">Message</span>
                </h2>
                <div>
                  <label className="text-[10px] font-bold tracking-wider uppercase mb-2 block" style={{ color: 'var(--color-royal-gold)' }}>Name *</label>
                  <input type="text" required className="w-full px-4 py-3.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)]" style={inputStyle}
                    value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-bold tracking-wider uppercase mb-2 block" style={{ color: 'var(--color-royal-gold)' }}>Email *</label>
                  <input type="email" required className="w-full px-4 py-3.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)]" style={inputStyle}
                    value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-bold tracking-wider uppercase mb-2 block" style={{ color: 'var(--color-royal-gold)' }}>Subject</label>
                  <input type="text" className="w-full px-4 py-3.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[var(--color-royal-gold)]" style={inputStyle}
                    value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-bold tracking-wider uppercase mb-2 block" style={{ color: 'var(--color-royal-gold)' }}>Message *</label>
                  <textarea rows={5} required className="w-full px-4 py-3.5 rounded-lg text-sm outline-none resize-none focus:ring-2 focus:ring-[var(--color-royal-gold)]" style={inputStyle}
                    value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
                </div>
                <button type="submit" className="btn-premium w-full text-center">Send Message</button>
              </motion.form>
            )}
          </div>
        </div>
      </section>

      {/* Location Details */}
      <section className="py-16 relative border-t" style={{ 
        background: isDark ? 'var(--color-charcoal-dark)' : 'var(--color-ivory-white)',
        borderColor: isDark ? 'rgba(212, 175, 55, 0.15)' : 'rgba(109, 7, 26, 0.1)'
      }}>
        <div className="w-full h-full flex items-center justify-center text-center">
          <div>
            <span className="text-4xl mb-4 block">📍</span>
            <h3 className="text-lg font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
              42 Road No. 36, <span className="gold-text">Jubilee Hills</span>
            </h3>
            <p className="text-sm mt-2 opacity-80">
              Hyderabad — 500033, Telangana, India
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
