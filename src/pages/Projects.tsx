import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { currentProjects, priorProjects } from '@/data/content'
import { MapPin, Building2, Maximize2, ArrowRight } from 'lucide-react'
import { CTA } from '@/components/sections/CTA'
import { cn } from '@/lib/utils'

type ProjectFilter = 'current' | 'prior' | 'all'

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('current')
  const { ref: heroRef, inView: heroInView } = useScrollAnimation()
  const { ref: projectsRef, inView: projectsInView } = useScrollAnimation()

  const displayedProjects = filter === 'current'
    ? currentProjects
    : filter === 'prior'
    ? priorProjects
    : [...currentProjects, ...priorProjects]

  return (
    <>
      <section ref={heroRef} className="pt-32 pb-16 bg-gradient-to-b from-navy-50 to-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-1 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-6">
              Our Portfolio
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-navy-900 mb-6">
              Transformative Developments
            </h1>
            <p className="text-xl text-navy-600 leading-relaxed">
              From sports stadiums to mixed-use developments, our projects create lasting value
              for communities across Boston and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      <section ref={projectsRef} className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={projectsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {[
              { value: 'current', label: 'Current Projects' },
              { value: 'prior', label: 'Prior Projects' },
              { value: 'all', label: 'All Projects' },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setFilter(option.value as ProjectFilter)}
                className={cn(
                  'px-6 py-3 rounded-full font-medium transition-all duration-300',
                  filter === option.value
                    ? 'bg-navy-900 text-white shadow-lg'
                    : 'bg-navy-100 text-navy-700 hover:bg-navy-200'
                )}
              >
                {option.label}
              </button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {displayedProjects.map((project, index) => (
                <motion.div
                  key={project.id + project.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-navy-100"
                >
                  <div className="aspect-[4/3] bg-gradient-to-br from-navy-200 to-navy-300 relative overflow-hidden">
                    <div className="absolute inset-0 bg-navy-900/30 group-hover:bg-navy-900/20 transition-colors duration-500" />
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Building2 className="text-white/30" size={80} />
                    </motion.div>

                    {'type' in project && (
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-gold-500 text-navy-900 text-xs font-semibold rounded-full">
                          {project.type}
                        </span>
                      </div>
                    )}

                    {'featured' in project && project.featured && (
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-navy-900 text-white text-xs font-semibold rounded-full">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-navy-500 text-sm mb-2">
                      <MapPin size={14} />
                      <span>{project.location}</span>
                    </div>

                    <h3 className="text-xl font-serif font-bold text-navy-900 mb-2 group-hover:text-gold-700 transition-colors">
                      {project.name}
                    </h3>

                    {'role' in project && (
                      <p className="text-gold-600 text-sm font-medium mb-2">
                        {project.role}
                      </p>
                    )}

                    {'size' in project && (
                      <div className="flex items-center gap-2 text-navy-500 text-sm mb-3">
                        <Maximize2 size={14} />
                        <span>{project.size}</span>
                      </div>
                    )}

                    {'description' in project && project.description && (
                      <p className="text-navy-600 text-sm leading-relaxed mb-4 line-clamp-3">
                        {project.description}
                      </p>
                    )}

                    {'features' in project && project.features && (
                      <ul className="space-y-1 mb-4">
                        {project.features.slice(0, 2).map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-navy-600">
                            <span className="w-1 h-1 bg-gold-500 rounded-full mt-1.5 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                        {project.features.length > 2 && (
                          <li className="text-xs text-navy-400">
                            +{project.features.length - 2} more features
                          </li>
                        )}
                      </ul>
                    )}

                    <button className="inline-flex items-center gap-2 text-navy-900 text-sm font-medium hover:text-gold-700 transition-colors group/btn">
                      View Details
                      <ArrowRight className="group-hover/btn:translate-x-1 transition-transform" size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="section-padding bg-navy-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1 bg-navy-200 text-navy-700 rounded-full text-sm font-medium mb-4">
                Our Track Record
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 mb-6">
                5+ Million Square Feet Developed
              </h2>
              <p className="text-xl text-navy-600 leading-relaxed mb-6">
                Our team has been involved in some of Boston's most significant development
                projects, from historic conversions to state-of-the-art mixed-use developments.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Mixed-Use', value: '4' },
                  { label: 'Commercial', value: '3' },
                  { label: 'Residential', value: '2' },
                  { label: 'Sports', value: '1' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white p-4 rounded-xl">
                    <div className="text-2xl font-serif font-bold text-navy-900">{stat.value}</div>
                    <div className="text-navy-600 text-sm">{stat.label} Projects</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-serif font-semibold text-navy-900 mb-6">
                Project Highlights
              </h3>
              <ul className="space-y-4">
                {[
                  'Landmark Center - 1.5M sq ft historic Sears warehouse conversion',
                  'Exchange South End - 1.6M sq ft biotech/biomedical hub',
                  'George White Stadium - Women\'s professional soccer stadium',
                  'Nubian Square Ascends - Life science training & cultural center',
                  '45 Province Street - 32-story luxury condo tower',
                ].map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3 text-navy-600">
                    <span className="w-2 h-2 bg-gold-500 rounded-full mt-2 flex-shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
