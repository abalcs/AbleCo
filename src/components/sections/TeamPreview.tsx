import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { teamMembers } from '@/data/content'
import { Button } from '@/components/ui/Button'

export function TeamPreview() {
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
            Our People
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-navy-900 mb-6">
            Meet the Team
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto">
            Experienced professionals with a shared commitment to community-focused development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group text-center"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative w-48 h-48 mx-auto mb-6 rounded-2xl overflow-hidden bg-gradient-to-br from-navy-200 to-navy-300"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl font-serif font-bold text-navy-400">
                    {member.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/60 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <a
                    href={`mailto:${member.email}`}
                    className="p-3 bg-gold-500 rounded-full text-navy-900 hover:bg-gold-400 transition-colors"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </motion.div>

              <h3 className="text-xl font-serif font-semibold text-navy-900 mb-1">
                {member.name}
              </h3>
              <p className="text-gold-600 font-medium mb-2">{member.title}</p>
              <p className="text-navy-500 text-sm">{member.location}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center"
        >
          <Link to="/team">
            <Button variant="primary" className="group">
              View Full Team
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
