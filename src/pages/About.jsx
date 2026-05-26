import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import SectionHeader from '../components/SectionHeader'
import { useTheme } from '../context/ThemeContext'

const values = [
  { icon: '🌶️', title: 'Godavari Spices', desc: 'Every recipe uses hand-blended, authentic spices sourced directly from Guntur and Godavari.' },
  { icon: '✨', title: 'Royal Heritage', desc: 'Savor royal Nizam recipes and rustic Rayalaseema home delicacies.' },
  { icon: '🎨', title: 'Visual Splendor', desc: 'Every dish is a work of art, presenting rustic flavors in a modern format.' },
  { icon: '🏛️', title: 'Grand Banquets', desc: 'We celebrate Telugu hospitality with warmth, elegance, and premium service.' },
]

const timeline = [
  { year: '2019', title: 'The Vision', desc: 'Our founders seek to bring the rich heritage of Andhra & Telangana under one luxury roof.' },
  { year: '2020', title: 'Culinary Journey', desc: 'Chef teams travel across towns in Rayalaseema, Telangana, and the Andhra coast to document ancient family recipes.' },
  { year: '2021', title: 'Grand Opening', desc: 'Ruchulu opens its luxury salon, welcoming lovers of authentic Telugu flavors.' },
  { year: '2023', title: 'Award Winning', desc: 'Voted "Best Fine Dining Regional Restaurant" in South India.' },
  { year: '2025', title: 'Michelin Recognition', desc: 'Proudly recognised for preserving authentic regional heritage.' },
]

export default function About() {
  const { isDark } = useTheme()

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center relative" style={{
        background: isDark
          ? 'linear-gradient(135deg, var(--color-matte-black) 0%, var(--color-burgundy-dark) 100%)'
          : 'linear-gradient(135deg, var(--color-ivory-white) 0%, var(--color-gold-light) 100%)',
      }}>
        <div className="absolute inset-0 mandala-bg" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)', color: isDark ? '#ffffff' : 'var(--color-matte-black)' }}>
            OUR <span className="gold-text">STORY</span>
          </h1>
          <p className="text-base leading-relaxed tracking-wide font-medium text-[var(--color-royal-gold)]" style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}>
            Born from a passion to showcase the unparalleled complexity of Telugu gastronomy — Ruchulu is a monument to tradition and modern luxury.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-6" style={{ background: isDark ? 'var(--color-matte-black)' : 'var(--color-ivory-white)' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="w-full h-80 rounded-xl overflow-hidden shadow-2xl border border-[var(--color-royal-gold)]/20">
              <img 
                src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80" 
                alt="Ruchulu Luxury Telugu Dining" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="section-title mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Preserving <span className="gold-text">Heritage</span>
            </h2>
            <p className="text-sm leading-relaxed mb-4 opacity-80">
              From the coast of Andhra Pradesh to the high plateaus of Telangana, the Telugu lands possess a rich, complex culinary history. It is a cuisine marked by spicy heat, complex tang, and fragrant rice.
            </p>
            <p className="text-sm leading-relaxed mb-4 opacity-80">
              At Ruchulu, we celebrate these traditions by serving authentic dishes using Guntur chillies, fresh local seafood, and age-old dum techniques, all packaged in a breathtaking, modern dark-luxury salon.
            </p>
            <p className="text-sm leading-relaxed font-bold text-[var(--color-royal-gold)]" style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}>
              Experience the true flavours of Andhra and Telangana.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6" style={{ background: isDark ? 'var(--color-charcoal-dark)' : 'var(--color-ivory-white)' }}>
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Our Pillars" subtitle="The values that define our fine-dining philosophy" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="p-8 rounded-xl text-center border"
                style={{
                  background: isDark ? 'var(--color-matte-black)' : '#ffffff',
                  borderColor: isDark ? 'rgba(212,175,55,0.15)' : 'rgba(109,7,26,0.1)',
                }}
              >
                <span className="text-4xl block mb-4">{v.icon}</span>
                <h3 className="text-base font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>{v.title}</h3>
                <p className="text-xs leading-relaxed opacity-75">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6" style={{ background: isDark ? 'var(--color-matte-black)' : 'var(--color-ivory-white)' }}>
        <div className="max-w-3xl mx-auto">
          <SectionHeader title="Our Journey" subtitle="Milestones that shaped Ruchulu" />
          <div className="relative">
            {/* Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(to bottom, var(--color-royal-gold), var(--color-deep-burgundy))' }} />
            {timeline.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative flex items-start gap-6 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} md:text-${i % 2 === 0 ? 'right' : 'left'}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} pl-12 md:pl-0`}>
                  <span className="text-xs font-bold tracking-widest text-[var(--color-royal-gold)]">{t.year}</span>
                  <h3 className="text-base font-bold mt-1" style={{ fontFamily: 'var(--font-heading)' }}>{t.title}</h3>
                  <p className="text-xs mt-1 leading-relaxed opacity-75">{t.desc}</p>
                </div>
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full mt-1 bg-[var(--color-royal-gold)]" style={{ boxShadow: '0 0 12px rgba(212,175,55,0.6)' }} />
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
