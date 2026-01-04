import { useState, useEffect } from 'react'
import { MessageCircle } from 'lucide-react'
import { useSettings } from '@/hooks/useSettings'

const FloatingWhatsApp = () => {
  const { settings, loading } = useSettings()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 900)
    return () => clearTimeout(timer)
  }, [])

  const handleWhatsAppClick = () => {
    if (!settings?.store_phone) return

    const phoneNumber = settings.store_phone.replace(/\D/g, '')
    let formattedNumber = phoneNumber

    if (!phoneNumber.startsWith('91') && phoneNumber.length === 10) {
      formattedNumber = `91${phoneNumber}`
    }

    const message = encodeURIComponent(
      "Yo 👋 I’ve got a question about a drop from TDA Collections."
    )

    window.open(
      `https://wa.me/${formattedNumber}?text=${message}`,
      '_blank'
    )
  }

  if (loading || !settings?.store_phone) return null

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
      }`}
    >
      {/* Tooltip */}
      <div className="absolute right-16 top-1/2 -translate-y-1/2 hidden md:block">
        <div className="bg-black text-white text-xs px-3 py-1 rounded-full shadow-lg">
          DM us
        </div>
      </div>

      <button
        onClick={handleWhatsAppClick}
        aria-label="Chat with TDA Collections on WhatsApp"
        className="
          relative flex items-center justify-center
          w-14 h-14 rounded-full
          bg-green-500 hover:bg-green-600
          shadow-lg hover:shadow-2xl
          transition-all duration-300
          group
        "
      >
        <MessageCircle className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />

        {/* Pulse indicator */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
          <span className="relative inline-flex h-4 w-4 rounded-full bg-green-500" />
        </span>
      </button>
    </div>
  )
}

export default FloatingWhatsApp
