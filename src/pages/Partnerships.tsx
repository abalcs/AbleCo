import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { partners } from '@/data/content'
import { Handshake, Users, Building2, Target } from 'lucide-react'
import { CTA } from '@/components/sections/CTA'

export function Partnerships() {
  const { ref: heroRef, inView: heroInView } = useScrollAnimation()
  const { ref: partnersRef, inView: partnersInView } = useScrollAnimation()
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
              Strategic Partners
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-navy-900 mb-6">
              Our Partnerships
            </h1>
            <p className="text-xl text-navy-600 leading-relaxed">
              We collaborate with industry-leading firms to deliver exceptional projects.
              Our strategic partnerships bring together the best expertise in architecture,
              engineering, finance, and construction.
            </p>
          </motion.div>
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
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 mb-6">
              Why We Partner
            </h2>
            <p className="text-xl text-navy-600 max-w-3xl mx-auto">
              Collaboration is at the heart of everything we do. Our partnerships enable
              us to tackle complex projects while maintaining the highest standards.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Handshake,
                title: 'Shared Values',
                description: 'We partner with firms that share our commitment to community and quality.',
              },
              {
                icon: Users,
                title: 'Diverse Expertise',
                description: 'Each partner brings specialized knowledge that enhances our projects.',
              },
              {
                icon: Building2,
                title: 'Proven Track Record',
                description: 'Our partners have demonstrated excellence in their respective fields.',
              },
              {
                icon: Target,
                title: 'Common Goals',
                description: 'We work together toward outcomes that benefit all stakeholders.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={approachInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center p-6"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 bg-navy-100 rounded-2xl flex items-center justify-center mx-auto mb-4"
                >
                  <item.icon className="text-navy-700" size={28} />
                </motion.div>
                <h3 className="text-lg font-serif font-semibold text-navy-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-navy-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section ref={partnersRef} className="section-padding bg-navy-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={partnersInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1 bg-navy-200 text-navy-700 rounded-full text-sm font-medium mb-4">
              Trusted Partners
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 mb-4">
              Our Strategic Network
            </h2>
            <p className="text-navy-600 max-w-2xl mx-auto">
              We're proud to work alongside these exceptional organizations in delivering
              transformative projects for Boston's communities.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={partner}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={partnersInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.03, duration: 0.4 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center min-h-[100px]"
              >
                <span className="text-navy-700 font-medium text-center text-sm">
                  {partner}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={partnersInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-center mt-12"
          >
            <p className="text-navy-500 text-sm">
              And many more industry-leading organizations...
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-1 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
                  Partner With Us
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 mb-6">
                  Join Our Network
                </h2>
                <p className="text-navy-600 leading-relaxed mb-6">
                  We're always looking to connect with organizations that share our values
                  and commitment to community-focused development. Whether you're in
                  architecture, engineering, finance, or construction, we'd love to
                  explore how we can work together.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    'Architecture & Design',
                    'Engineering & Construction',
                    'Finance & Investment',
                    'Community Organizations',
                    'Government Agencies',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-navy-700">
                      <span className="w-2 h-2 bg-gold-500 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-navy-50 rounded-2xl p-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-navy-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Handshake className="text-gold-400" size={36} />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-navy-900 mb-4">
                    Let's Collaborate
                  </h3>
                  <p className="text-navy-600 mb-6">
                    Interested in partnering with Able Company? We'd love to hear from you.
                  </p>
                  <a
                    href="mailto:info@ablecompany.us"
                    className="inline-flex items-center justify-center px-6 py-3 bg-gold-500 text-navy-900 font-semibold rounded-lg hover:bg-gold-400 transition-colors"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
