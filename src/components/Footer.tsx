import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react'
import logoImage from '../assets/logo.png'
import { useSettings } from '@/hooks/useSettings'
import QRCodeComponent from './QRCode'
import { MarqueeAnimation } from '@/components/ui/marquee-effect'
import { motion } from 'framer-motion'

interface FooterProps {
  isAdminRoute?: boolean
}

const columnAnimation = {
  hidden: { opacity: 0, y: 25 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.19, 1, 0.22, 1],
      delay: i * 0.15,
    },
  }),
}

const Footer: React.FC<FooterProps> = ({ isAdminRoute = false }) => {
  if (isAdminRoute) return null

  const { settings } = useSettings()

  const contactInfo = {
    phone: settings?.store_phone || '+91 99966 16153',
    email: settings?.store_email || 'support@tdacollections.in',
    address:
      settings?.store_address ||
      'TDA Collections HQ\nIndia',
    storeName: settings?.store_name || 'TDA Collections',
  }

  return (
    <motion.footer
      className="bg-[#F4F4F4] text-black mt-24 border-t border-black/10"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* BRAND */}
          <motion.div
            className="space-y-5"
            variants={columnAnimation}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3">
              <img src={logoImage} alt="TDA Collections" className="w-12 h-12 object-contain" />
              <h3 className="text-2xl font-extrabold uppercase tracking-tight">
                {contactInfo.storeName}
              </h3>
            </div>

            <p className="text-black/70 leading-relaxed text-sm">
              Streetwear built from culture — limited drops, bold fits,
              and designs inspired by the streets.
            </p>

            <div className="flex space-x-4 pt-2">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                >
                  <Icon className="h-5 w-5 cursor-pointer hover:text-black/70" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* QUICK LINKS */}
          <motion.div
            className="space-y-4"
            variants={columnAnimation}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
          >
            <h4 className="text-sm font-bold uppercase tracking-wide">
              Quick Links
            </h4>

            <div className="space-y-2 text-black/70 text-sm">
              <Link to="/" className="block hover:text-black">Home</Link>
              <Link to="/products" className="block hover:text-black">Shop All</Link>
              <Link to="/about" className="block hover:text-black">About TDA</Link>
              <Link to="/contact" className="block hover:text-black">Contact</Link>
            </div>
          </motion.div>

          {/* ACCOUNT */}
          <motion.div
            className="space-y-4"
            variants={columnAnimation}
            initial="hidden"
            whileInView="visible"
            custom={2}
            viewport={{ once: true }}
          >
            <h4 className="text-sm font-bold uppercase tracking-wide">
              Account
            </h4>

            <div className="space-y-2 text-black/70 text-sm">
              <Link to="/profile" className="block hover:text-black">My Account</Link>
              <Link to="/auth" className="block hover:text-black">Login / Register</Link>
              <Link to="/cart" className="block hover:text-black">Cart</Link>
              <Link to="/checkout" className="block hover:text-black">Checkout</Link>
            </div>
          </motion.div>

          {/* CATEGORIES */}
          <motion.div
            className="space-y-4"
            variants={columnAnimation}
            initial="hidden"
            whileInView="visible"
            custom={3}
            viewport={{ once: true }}
          >
            <h4 className="text-sm font-bold uppercase tracking-wide">
              Categories
            </h4>

            <div className="space-y-2 text-black/70 text-sm">
              <Link to="/products" className="block hover:text-black">T-Shirts</Link>
              <Link to="/products" className="block hover:text-black">Hoodies</Link>
              <Link to="/products" className="block hover:text-black">Oversized Fits</Link>
              <Link to="/products" className="block hover:text-black">Limited Drops</Link>
            </div>
          </motion.div>

          {/* CONTACT */}
          <motion.div
            className="space-y-4"
            variants={columnAnimation}
            initial="hidden"
            whileInView="visible"
            custom={4}
            viewport={{ once: true }}
          >
            <h4 className="text-sm font-bold uppercase tracking-wide">
              Contact
            </h4>

            <div className="space-y-4 text-black/70 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4" />
                <span>{contactInfo.phone}</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <span>{contactInfo.email}</span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1" />
                <span className="whitespace-pre-line">
                  {contactInfo.address}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* MARQUEE + BOTTOM */}
        <div className="mt-14 pt-8 border-t border-black/10">
          <MarqueeAnimation
            direction="left"
            baseVelocity={-1.1}
            className="text-black/60 py-3 text-xs uppercase tracking-widest"
          >
            Limited Drops • Street Culture • Designed in India • No Restocks • TDA Originals
          </MarqueeAnimation>

          <div className="flex flex-col md:flex-row justify-between items-center mt-6">
            <p className="text-black/60 text-sm">
              © 2026 {contactInfo.storeName}. All rights reserved.
            </p>

            <div className="flex items-center gap-6 mt-4 md:mt-0 text-sm text-black/70">
              <Link to="/about" className="hover:text-black">About</Link>
              <Link to="/contact" className="hover:text-black">Contact</Link>
              <Link to="/products" className="hover:text-black">Shop</Link>
              <QRCodeComponent />
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}

export default Footer
