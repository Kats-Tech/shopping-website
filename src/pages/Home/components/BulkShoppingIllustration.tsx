import React from "react";
import { motion } from "framer-motion";

const BulkShoppingIllustration = () => {
  return (
    <div className="relative w-full h-[500px] bg-gradient-to-br from-neutral-100 via-white to-neutral-200 rounded-3xl overflow-hidden shadow-2xl border border-black/10">

      {/* Subtle Grid Background */}
      <div className="absolute inset-0 opacity-[0.04]">
        <svg width="100%" height="100%" viewBox="0 0 400 400">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#000"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Illustration */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg width="420" height="420" viewBox="0 0 420 420">

          {/* Cart */}
          <motion.g
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <rect x="150" y="210" width="120" height="85" rx="14" fill="#111" />
            <rect x="162" y="220" width="96" height="60" rx="8" fill="#fff" />
            <circle cx="170" cy="305" r="9" fill="#111" />
            <circle cx="250" cy="305" r="9" fill="#111" />
            <path
              d="M140 185 L160 185 L160 210 L270 210 L270 185 L290 185"
              stroke="#111"
              strokeWidth="3"
              fill="none"
            />
          </motion.g>

          {/* T-Shirt */}
          <motion.g
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <rect x="90" y="150" width="46" height="46" rx="8" fill="#000" />
            <text x="113" y="182" textAnchor="middle" fontSize="22" fill="#fff">👕</text>
          </motion.g>

          {/* Hoodie */}
          <motion.g
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <rect x="290" y="155" width="46" height="46" rx="8" fill="#000" />
            <text x="313" y="187" textAnchor="middle" fontSize="22" fill="#fff">🧥</text>
          </motion.g>

          {/* Cap */}
          <motion.g
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <rect x="135" y="95" width="46" height="46" rx="8" fill="#000" />
            <text x="158" y="128" textAnchor="middle" fontSize="22" fill="#fff">🧢</text>
          </motion.g>

          {/* Sneakers */}
          <motion.g
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <rect x="235" y="100" width="46" height="46" rx="8" fill="#000" />
            <text x="258" y="132" textAnchor="middle" fontSize="22" fill="#fff">👟</text>
          </motion.g>

          {/* Floating Discount */}
          <motion.g
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            <circle cx="100" cy="80" r="16" fill="#000" />
            <text x="100" y="86" textAnchor="middle" fontSize="14" fill="#fff">%</text>
          </motion.g>

          {/* Shipping */}
          <motion.g
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: 1 }}
          >
            <circle cx="325" cy="85" r="16" fill="#000" />
            <text x="325" y="90" textAnchor="middle" fontSize="14" fill="#fff">🚚</text>
          </motion.g>

          {/* Drop Badge */}
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
          >
            <ellipse cx="210" cy="335" rx="70" ry="26" fill="#000" />
            <text x="210" y="330" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="bold">
              BULK ORDERS
            </text>
            <text x="210" y="346" textAnchor="middle" fontSize="14" fill="#fff" fontWeight="bold">
              DROP DEALS
            </text>
          </motion.g>

        </svg>
      </div>

      {/* Fabric Quality */}
      <div className="absolute top-6 left-6 bg-white/95 backdrop-blur px-4 py-2 rounded-full shadow">
        <span className="text-sm font-semibold text-black">Premium Fabric</span>
      </div>

      {/* Bulk Orders */}
      <div className="absolute bottom-6 right-6 bg-black text-white px-4 py-2 rounded-full shadow">
        <span className="text-sm font-semibold">Bulk Orders</span>
      </div>

      {/* Floating dots */}
      <motion.div
        className="absolute top-16 right-16 w-3 h-3 bg-black rounded-full"
        animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-16 w-4 h-4 bg-black/70 rounded-full"
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      />
    </div>
  );
};

export default BulkShoppingIllustration;
