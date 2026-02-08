import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Mail, ArrowUpRight } from 'lucide-react'
import { companyInfo, navigation } from '@/data/content'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center">
                  <span className="text-navy-900 font-serif font-bold text-xl">A</span>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-white">
                    {companyInfo.name}
                  </h3>
                  <p className="text-navy-300 text-sm">
                    {companyInfo.tagline}
                  </p>
                </div>
              </div>
            </Link>
            <p className="text-navy-300 max-w-md leading-relaxed mb-6">
              Boston's premier real estate development firm. With {companyInfo.experience},
              we're committed to building projects that strengthen urban communities through
              collaboration and consensus.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-2 text-navy-300 hover:text-gold-400 transition-colors"
              >
                <Mail size={18} />
                <span>{companyInfo.email}</span>
              </a>
              <div className="flex items-start gap-2 text-navy-300">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>{companyInfo.address}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-white">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="group flex items-center gap-2 text-navy-300 hover:text-gold-400 transition-colors"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-white">
              Our Focus
            </h4>
            <ul className="space-y-3 text-navy-300">
              <li>Mixed-Use Development</li>
              <li>Urban Revitalization</li>
              <li>Commercial Real Estate</li>
              <li>Community Partnerships</li>
              <li>Sustainable Building</li>
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-px bg-gradient-to-r from-transparent via-navy-700 to-transparent my-12"
        />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-navy-400 text-sm">
            &copy; {currentYear} {companyInfo.name}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-navy-400">
            <Link to="/privacy" className="hover:text-gold-400 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-gold-400 transition-colors">
              Terms of Use
            </Link>
          </div>
          <p className="text-navy-500 text-xs">
            Photography by {companyInfo.photoCredit}
          </p>
        </div>
      </div>
    </footer>
  )
}
