import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { teamMembers } from '@/data/content'

export function Quote() {
  const { ref, inView } = useScrollAnimation()
  const billQuote = teamMembers.find((m) => m.quote)

  if (!billQuote) return null

  return (
    <section ref={ref} className="section-padding bg-navy-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(251,191,36,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(251,191,36,0.05),transparent_50%)]" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="text-6xl text-gold-500 mb-8"
          >
            "
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-serif text-white leading-relaxed mb-8"
          >
            Good real estate development integrates the community's needs into every project.
            We see ourselves as good stewards – for the process, the project, the neighborhood,
            and our investors. We have a responsibility to benefit others besides ourselves.
          </motion.blockquote>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mb-4">
              <span className="text-gold-500 font-serif font-bold text-2xl">
                {billQuote.name.charAt(0)}
              </span>
            </div>
            <cite className="not-italic">
              <div className="text-white font-semibold text-lg">{billQuote.name}</div>
              <div className="text-navy-300">{billQuote.title}</div>
            </cite>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
