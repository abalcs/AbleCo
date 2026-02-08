import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Building2 } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { currentProjects } from '@/data/content'
import { Button } from '@/components/ui/Button'

export function FeaturedProjects() {
  const { ref, inView } = useScrollAnimation()
  const featured = currentProjects.filter((p) => p.featured)

  return (
    <section ref={ref} className="section-padding bg-navy-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <span className="inline-block px-4 py-1 bg-navy-200 text-navy-700 rounded-full text-sm font-medium mb-4">
              Our Work
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-navy-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-navy-600 max-w-xl">
              Transformative developments that strengthen communities and create lasting value.
            </p>
          </div>
          <Link to="/projects" className="mt-6 md:mt-0">
            <Button variant="secondary" className="group">
              View All Projects
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featured.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="aspect-[16/10] bg-gradient-to-br from-navy-200 to-navy-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-navy-900/40 group-hover:bg-navy-900/30 transition-colors duration-500" />
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Building2 className="text-white/30" size={120} />
                </motion.div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-gold-500 text-navy-900 text-sm font-semibold rounded-full">
                    {project.type}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-2 text-navy-500 text-sm mb-3">
                  <MapPin size={16} />
                  <span>{project.location}</span>
                </div>

                <h3 className="text-2xl font-serif font-bold text-navy-900 mb-3 group-hover:text-gold-700 transition-colors">
                  {project.name}
                </h3>

                <p className="text-navy-600 leading-relaxed mb-4">
                  {project.description}
                </p>

                {'features' in project && project.features && (
                  <ul className="space-y-2 mb-4">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-navy-600">
                        <span className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 text-navy-900 font-medium hover:text-gold-700 transition-colors group/link"
                >
                  Learn More
                  <ArrowRight className="group-hover/link:translate-x-1 transition-transform" size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
