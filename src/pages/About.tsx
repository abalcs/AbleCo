import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { companyInfo, coreValues, stats } from '@/data/content'
import { Search, Handshake, Users, Trophy, Shield, Building2, Target, Heart } from 'lucide-react'
import { CTA } from '@/components/sections/CTA'

const iconMap = {
  Search,
  Handshake,
  Users,
  Trophy,
  Shield,
}

export function About() {
  const { ref: heroRef, inView: heroInView } = useScrollAnimation()
  const { ref: storyRef, inView: storyInView } = useScrollAnimation()
  const { ref: valuesRef, inView: valuesInView } = useScrollAnimation()
  const { ref: approachRef, inView: approachInView } = useScrollAnimation()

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
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-navy-900 mb-6">
              Building Boston's Future, Together
            </h1>
            <p className="text-xl text-navy-600 leading-relaxed">
              {companyInfo.name} is a Boston-based real estate development firm established in {companyInfo.founded}.
              We bring together founding principals with a combined {companyInfo.experience.toLowerCase()} spanning
              development, finance, and project management.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center p-6 rounded-2xl bg-navy-50"
              >
                <div className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 mb-2">
                  {stat.value}
                </div>
                <p className="text-navy-600 text-sm font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section ref={storyRef} className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1 bg-navy-100 text-navy-700 rounded-full text-sm font-medium mb-4">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 mb-6">
                A Different Approach to Development
              </h2>
              <div className="space-y-4 text-navy-600 leading-relaxed">
                <p>
                  We focus on addressing urban development challenges through a collaborative approach.
                  Our strategy emphasizes understanding neighborhood dynamics and market conditions to
                  identify opportunities that strengthen communities rather than exploit them.
                </p>
                <p>
                  As Boston natives and long-time residents, we understand the unique character of each
                  neighborhood. This knowledge, combined with our extensive experience in development,
                  finance, and project management, allows us to create projects that truly serve their communities.
                </p>
                <p>
                  We believe that good real estate development has the power to transform neighborhoods
                  for the better – creating spaces where people can live, work, and thrive while respecting
                  the existing fabric of the community.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-navy-200 to-navy-300 rounded-2xl overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Building2 className="text-navy-400/50" size={200} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-serif text-xl">
                    "Real estate done well has a chance to transform neighborhoods for the better."
                  </p>
                  <p className="text-navy-200 mt-2">— Bill Keravuori, Founding Partner</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section ref={valuesRef} className="section-padding bg-navy-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
              Our Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 mb-6">
              Guiding Principles
            </h2>
            <p className="text-xl text-navy-600 max-w-3xl mx-auto">
              These five core values guide every decision we make and every project we undertake.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, index) => {
              const Icon = iconMap[value.icon as keyof typeof iconMap]
              return (
                <motion.div
                  key={value.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="w-14 h-14 bg-gold-100 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="text-gold-700" size={28} />
                  </div>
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

      <section ref={approachRef} className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={approachInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 bg-navy-100 text-navy-700 rounded-full text-sm font-medium mb-4">
              How We Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 mb-6">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Community-Focused',
                description: 'We prioritize early stakeholder engagement to understand community needs and integrate them into every project.',
              },
              {
                icon: Users,
                title: 'Collaborative',
                description: 'We believe in dialogue and compromise to reach solutions that benefit neighborhoods and the city as a whole.',
              },
              {
                icon: Heart,
                title: 'Accountable',
                description: 'We maintain long-term commitment to our developed projects and the promises we make to our communities.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={approachInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="text-center p-8"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-20 h-20 bg-navy-900 rounded-2xl flex items-center justify-center mx-auto mb-6"
                >
                  <item.icon className="text-gold-400" size={36} />
                </motion.div>
                <h3 className="text-xl font-serif font-semibold text-navy-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-navy-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
