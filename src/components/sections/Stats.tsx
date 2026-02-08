import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { stats } from '@/data/content'

export function Stats() {
  const { ref, inView } = useScrollAnimation()

  return (
    <section ref={ref} className="py-16 bg-navy-50">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0.5 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ delay: index * 0.15 + 0.2, type: 'spring', stiffness: 200 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-navy-900 mb-2"
              >
                {stat.value}
              </motion.div>
              <p className="text-navy-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
