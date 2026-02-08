import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { companyInfo } from '@/data/content'
import { Mail, MapPin, Send, CheckCircle, Building2 } from 'lucide-react'
import { Input, Textarea } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { ref: heroRef, inView: heroInView } = useScrollAnimation()
  const { ref: formRef, inView: formInView } = useScrollAnimation()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    console.log('Form submitted:', data)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitted(true)
    reset()
    setTimeout(() => setIsSubmitted(false), 5000)
  }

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
              Get in Touch
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-navy-900 mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-navy-600 leading-relaxed">
              Whether you're a potential partner, investor, or community member,
              we'd love to hear from you. Let's discuss how we can work together.
            </p>
          </motion.div>
        </div>
      </section>

      <section ref={formRef} className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-serif font-bold text-navy-900 mb-6">
                Send Us a Message
              </h2>
              <p className="text-navy-600 mb-8">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-sage-50 border border-sage-200 rounded-2xl p-8 text-center"
                >
                  <CheckCircle className="text-sage-600 mx-auto mb-4" size={48} />
                  <h3 className="text-xl font-serif font-semibold text-navy-900 mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-navy-600">
                    Thank you for reaching out. We'll get back to you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="Your Name"
                      id="name"
                      placeholder="John Smith"
                      error={errors.name?.message}
                      {...register('name')}
                    />
                    <Input
                      label="Email Address"
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      error={errors.email?.message}
                      {...register('email')}
                    />
                  </div>

                  <Input
                    label="Company (Optional)"
                    id="company"
                    placeholder="Your company name"
                    {...register('company')}
                  />

                  <Input
                    label="Subject"
                    id="subject"
                    placeholder="How can we help you?"
                    error={errors.subject?.message}
                    {...register('subject')}
                  />

                  <Textarea
                    label="Message"
                    id="message"
                    rows={6}
                    placeholder="Tell us about your project or inquiry..."
                    error={errors.message?.message}
                    {...register('message')}
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={isSubmitting}
                    className="w-full sm:w-auto"
                  >
                    <Send className="mr-2" size={18} />
                    Send Message
                  </Button>
                </form>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div className="bg-navy-900 rounded-2xl p-8 text-white mb-8">
                <h3 className="text-2xl font-serif font-semibold mb-6">
                  Contact Information
                </h3>

                <div className="space-y-6">
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="flex items-center gap-4 text-navy-200 hover:text-gold-400 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                      <Mail className="text-gold-400" size={24} />
                    </div>
                    <div>
                      <div className="text-sm text-navy-400">Email</div>
                      <div className="text-white font-medium">{companyInfo.email}</div>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-gold-400" size={24} />
                    </div>
                    <div>
                      <div className="text-sm text-navy-400">Office</div>
                      <div className="text-white font-medium">{companyInfo.address}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-navy-300 text-sm leading-relaxed">
                    Our office is located in the heart of Boston. We welcome visitors
                    by appointment. Please reach out via email to schedule a meeting.
                  </p>
                </div>
              </div>

              <div className="bg-navy-50 rounded-2xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-navy-200 rounded-xl flex items-center justify-center">
                    <Building2 className="text-navy-700" size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-navy-900">Able Company</h4>
                    <p className="text-navy-600 text-sm">{companyInfo.tagline}</p>
                  </div>
                </div>

                <p className="text-navy-600 text-sm leading-relaxed mb-4">
                  Founded in {companyInfo.founded}, Able Company is a Boston-based
                  real estate development firm with {companyInfo.experience.toLowerCase()}.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Founded', value: companyInfo.founded.toString() },
                    { label: 'Location', value: 'Boston, MA' },
                  ].map((item) => (
                    <div key={item.label} className="bg-white rounded-lg p-3">
                      <div className="text-xs text-navy-500">{item.label}</div>
                      <div className="font-semibold text-navy-900">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-bold text-navy-900 mb-6">
              Frequently Asked Questions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {[
                {
                  q: 'What types of projects do you develop?',
                  a: 'We focus on mixed-use developments, commercial properties, sports facilities, and urban revitalization projects.',
                },
                {
                  q: 'Do you work with community groups?',
                  a: 'Absolutely. Community engagement is central to our approach. We prioritize early stakeholder involvement in all our projects.',
                },
                {
                  q: 'Are you open to investment partnerships?',
                  a: 'Yes, we work with a variety of investment partners. Please reach out to discuss potential opportunities.',
                },
                {
                  q: 'How do you select projects?',
                  a: 'We focus on opportunities that strengthen urban communities while creating value for all stakeholders.',
                },
              ].map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md"
                >
                  <h4 className="font-serif font-semibold text-navy-900 mb-2">{faq.q}</h4>
                  <p className="text-navy-600 text-sm leading-relaxed">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
