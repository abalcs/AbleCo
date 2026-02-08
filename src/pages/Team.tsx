import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { teamMembers } from '@/data/content'
import { Mail, MapPin, GraduationCap, Quote } from 'lucide-react'
import { CTA } from '@/components/sections/CTA'

export function Team() {
  const { ref: heroRef, inView: heroInView } = useScrollAnimation()
  const { ref: teamRef, inView: teamInView } = useScrollAnimation()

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
              Our People
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-navy-900 mb-6">
              Meet the Team
            </h1>
            <p className="text-xl text-navy-600 leading-relaxed">
              Experienced professionals with a shared commitment to community-focused development
              and creating lasting value in Boston's neighborhoods.
            </p>
          </motion.div>
        </div>
      </section>

      <section ref={teamRef} className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-16">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 50 }}
                animate={teamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative aspect-[4/5] bg-gradient-to-br from-navy-200 to-navy-300 rounded-2xl overflow-hidden shadow-xl"
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[120px] font-serif font-bold text-navy-400/50">
                        {member.name.split(' ').map((n) => n[0]).join('')}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <div className="flex items-center gap-2 text-gold-400 text-sm mb-2">
                        <MapPin size={16} />
                        <span>{member.location}</span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="inline-block px-3 py-1 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
                    {member.title}
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 mb-4">
                    {member.name}
                  </h2>

                  <p className="text-navy-600 leading-relaxed mb-6">
                    {member.bio}
                  </p>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-navy-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="text-navy-700" size={20} />
                      </div>
                      <div>
                        <div className="text-sm text-navy-500 font-medium mb-1">Education</div>
                        <p className="text-navy-700 text-sm">{member.education}</p>
                      </div>
                    </div>

                    {'interests' in member && member.interests && (
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-navy-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-navy-700 text-lg">♥</span>
                        </div>
                        <div>
                          <div className="text-sm text-navy-500 font-medium mb-1">Interests</div>
                          <p className="text-navy-700 text-sm">{member.interests}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {'quote' in member && member.quote && (
                    <div className="bg-navy-50 rounded-xl p-6 mb-6">
                      <Quote className="text-gold-500 mb-3" size={24} />
                      <p className="text-navy-700 italic leading-relaxed">
                        "{member.quote}"
                      </p>
                    </div>
                  )}

                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 text-white rounded-lg hover:bg-navy-800 transition-colors"
                  >
                    <Mail size={18} />
                    Contact {member.name.split(' ')[0]}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 mb-6">
              65+ Years Combined Experience
            </h2>
            <p className="text-xl text-navy-600 leading-relaxed mb-8">
              Our founding principals bring together decades of experience in development,
              finance, and project management. This deep expertise allows us to navigate
              complex projects while maintaining our commitment to community values.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: 'Real Estate Development', years: '30+' },
                { label: 'Commercial Finance', years: '25+' },
                { label: 'Project Management', years: '20+' },
              ].map((exp) => (
                <div key={exp.label} className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-3xl font-serif font-bold text-gold-600 mb-2">
                    {exp.years}
                  </div>
                  <div className="text-navy-700 font-medium">{exp.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
