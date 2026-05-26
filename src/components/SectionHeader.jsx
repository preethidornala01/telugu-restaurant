import { motion } from 'framer-motion'

export default function SectionHeader({ title, subtitle, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      <div className="ornament-divider mb-4">
        <span style={{ color: 'var(--color-royal-gold)', fontSize: '1.2rem' }}>✦</span>
      </div>
      <h2 className="section-title text-white dark:text-white" style={{ fontFamily: 'var(--font-heading)', color: light ? 'var(--color-ivory-white)' : undefined }}>
        {title}
      </h2>
      {subtitle && (
        <p className="section-subtitle mt-3" style={light ? { color: 'var(--color-gold-light)' } : {}}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
