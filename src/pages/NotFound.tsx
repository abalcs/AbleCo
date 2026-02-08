import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-navy-50 to-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="text-[150px] sm:text-[200px] font-serif font-bold text-navy-200 leading-none mb-4"
          >
            404
          </motion.div>

          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 mb-4">
            Page Not Found
          </h1>

          <p className="text-xl text-navy-600 mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/">
              <Button variant="primary" className="group">
                <Home className="mr-2" size={18} />
                Go Home
              </Button>
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 text-navy-700 hover:text-navy-900 font-medium transition-colors"
            >
              <ArrowLeft size={18} />
              Go Back
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
