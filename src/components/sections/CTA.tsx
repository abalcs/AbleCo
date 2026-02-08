import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { companyInfo } from '@/data/content'
import { Button } from '@/components/ui/Button'

export function CTA() {
  const { ref, inView } = useScrollAnimation()

  return (
    <section ref={ref} className="section-padding bg-gradient-to-br from-navy-800 to-navy-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-gold-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-gold-500/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4 sm:mb-6">
              Let's Build Something Great Together
            </h2>
            <p className="text-lg sm:text-xl text-navy-200 mb-6 sm:mb-8 leading-relaxed">
              Whether you're a potential partner, investor, or community member,
              we'd love to hear from you. Let's discuss how we can work together
              to create lasting value in our neighborhoods.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Link to="/contact" className="w-full sm:w-auto">
                <Button variant="gold" size="lg" className="group w-full sm:w-auto">
                  Get in Touch
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/projects" className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-transparent border-white/30 text-white hover:bg-white/10 w-full sm:w-auto"
                >
                  View Projects
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 sm:p-8 border border-white/20"
          >
            <h3 className="text-xl sm:text-2xl font-serif font-semibold text-white mb-4 sm:mb-6">
              Contact Information
            </h3>
            <div className="space-y-4 sm:space-y-6">
              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-3 sm:gap-4 text-navy-200 hover:text-gold-400 transition-colors group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-gold-500/20 transition-colors flex-shrink-0">
                  <Mail className="text-gold-400" size={20} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm text-navy-400">Email Us</div>
                  <div className="text-white font-medium text-sm sm:text-base truncate">{companyInfo.email}</div>
                </div>
              </a>

              <div className="flex items-start gap-3 sm:gap-4 text-navy-200">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-gold-400" size={20} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm text-navy-400">Visit Us</div>
                  <div className="text-white font-medium text-sm sm:text-base">{companyInfo.address}</div>
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-white/10">
              <p className="text-navy-300 text-xs sm:text-sm">
                Founded in {companyInfo.founded} with {companyInfo.experience.toLowerCase()}.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
