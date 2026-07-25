import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
const stats = [
  { icon: '🏥', value: '200+', label: 'Clinics', sub: 'Verified & rated' },
  { icon: '🍽️', value: '85', label: 'Cataurants', sub: 'Pet-friendly dining' },
  { icon: '🏠', value: '120', label: 'Hostels', sub: '5-star pet stays' },
  { icon: '📖', value: '10K+', label: 'Stories', sub: 'From pet parents' },
]

function StatItem({ stat, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col items-center text-center px-4"
    >
      <span className="text-3xl mb-2" role="img" aria-hidden="true">{stat.icon}</span>
      <p className="font-display font-bold text-2xl text-primary leading-none mb-0.5">
        {stat.value}
      </p>
      <p className="text-sm font-semibold text-on-surface">{stat.label}</p>
      <p className="text-xs text-on-surface-variant mt-0.5">{stat.sub}</p>
    </motion.div>
  )
}
export function StatsBar() {
  return (
    <section className="bg-surface-container border-y border-outline-variant/30 py-10" aria-label="Platform statistics">
      <div className="container-kindred grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-outline-variant/30">
        {stats.map((stat, i) => (
          <StatItem key={stat.label} stat={stat} index={i} />
        ))}
      </div>
    </section>
  )
}
