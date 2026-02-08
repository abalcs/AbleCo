import { motion } from 'framer-motion'
import { Search, Handshake, Users, Trophy, Shield } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { coreValues } from '@/data/content'

const iconMap = {
  Search,
  Handshake,
  Users,
  Trophy,
  Shield,
}

export function Values() {
  const { ref, inView } = useScrollAnimation()

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
            Our Philosophy
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-navy-900 mb-6">
            Core Values
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto">
            We believe good real estate development integrates the community's needs
            into every project. These principles guide everything we do.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreValues.map((value, index) => {
            const Icon = iconMap[value.icon as keyof typeof iconMap]
            return (
              <motion.div
                key={value.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group relative p-8 bg-white rounded-2xl border border-navy-100 hover:border-gold-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-400 to-gold-600 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-14 h-14 bg-navy-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gold-100 transition-colors duration-300"
                >
                  <Icon className="text-navy-700 group-hover:text-gold-700 transition-colors duration-300" size={28} />
                </motion.div>

                <h3 className="text-xl font-serif font-semibold text-navy-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-navy-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
