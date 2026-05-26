import { Link } from 'react-router-dom'
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube, FaTripadvisor } from 'react-icons/fa'
import { HiOutlinePhone, HiOutlineMail, HiOutlineLocationMarker } from 'react-icons/hi'
import { useTheme } from '../context/ThemeContext'

export default function Footer() {
  const { isDark } = useTheme()
  const bg = isDark ? 'var(--color-charcoal-dark)' : 'var(--color-matte-black)'

  return (
    <footer className="relative mandala-bg" style={{ background: bg, color: 'var(--color-ivory-white)' }}>
      {/* Gold top border */}
      <div className="h-1" style={{ background: 'linear-gradient(to right, var(--color-royal-gold), var(--color-deep-burgundy), var(--color-gold-light))' }} />

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 gold-text" style={{ fontFamily: 'var(--font-heading)' }}>
              Ruchulu
            </h3>
            <p className="text-sm leading-relaxed mb-6 text-[var(--color-royal-gold)]" style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}>
              Where Tradition Meets Modern Dining
            </p>
            <p className="text-sm leading-relaxed opacity-70">
              Savor the authentic culinary heritage of Andhra & Telangana, served in a luxurious contemporary dining experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6 text-[var(--color-royal-gold)]">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/menu', label: 'Menu' },
                { to: '/about', label: 'Our Story' },
                { to: '/reservation', label: 'Reservations' },
                { to: '/contact', label: 'Contact' }
              ].map(l => (
                <Link key={l.to} to={l.to} className="text-sm transition-colors duration-300 hover:text-[var(--color-royal-gold)] opacity-80 hover:opacity-100">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6 text-[var(--color-royal-gold)]">Contact Us</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <HiOutlineLocationMarker className="w-5 h-5 mt-0.5 shrink-0 text-[var(--color-royal-gold)]" />
                <span className="text-sm opacity-80">42 Road No. 36, Jubilee Hills, Hyderabad — 500033</span>
              </div>
              <div className="flex items-center gap-3">
                <HiOutlinePhone className="w-5 h-5 shrink-0 text-[var(--color-royal-gold)]" />
                <span className="text-sm opacity-80">+91 40 2345 6789</span>
              </div>
              <div className="flex items-center gap-3">
                <HiOutlineMail className="w-5 h-5 shrink-0 text-[var(--color-royal-gold)]" />
                <span className="text-sm opacity-80 font-medium">hello@ruchulu.com</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6 text-[var(--color-royal-gold)]">Opening Hours</h4>
            <div className="flex flex-col gap-3 text-sm opacity-80">
              <div className="flex justify-between"><span>Mon — Fri</span><span>12:00 — 23:00</span></div>
              <div className="flex justify-between"><span>Saturday</span><span>11:00 — 00:00</span></div>
              <div className="flex justify-between"><span>Sunday</span><span>11:00 — 22:00</span></div>
              <div className="mt-4 pt-4 border-t border-[var(--color-royal-gold)]/20">
                <p className="text-xs text-[var(--color-royal-gold)]">🏛️ Kitchen closes 1 hour before closing</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-[var(--color-royal-gold)]/15">
          <p className="text-xs opacity-60">
            © 2026 Ruchulu. All rights reserved. Crafted with ❤️
          </p>
          <div className="flex items-center gap-4">
            {[FaInstagram, FaFacebookF, FaTwitter, FaYoutube, FaTripadvisor].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 border border-[var(--color-royal-gold)]/30 text-[var(--color-royal-gold)] hover:bg-[var(--color-royal-gold)] hover:text-black">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
