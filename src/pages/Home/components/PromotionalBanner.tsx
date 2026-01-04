import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import heroImage from '@/assets/hero.png';

const PromotionalBanner = () => {
  const navigate = useNavigate();

  return (
    <motion.section
      className="relative h-[420px] md:h-[520px] overflow-hidden"
      initial={{ opacity: 0, scale: 1.03 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      {/* BACKGROUND IMAGE */}
      <img
        src={heroImage}
        alt="TDA Collections Drop"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* CONTENT */}
      <div className="relative z-10 h-full flex items-end md:items-center">
        <div className="max-w-6xl mx-auto px-6 pb-10 md:pb-0">

          <motion.span
            className="inline-block mb-4 px-4 py-1 text-xs tracking-widest uppercase bg-white text-black rounded-full"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Limited Drop
          </motion.span>

          <motion.h2
            className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tight leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Streetwear That <br /> Moves Fast
          </motion.h2>

          <motion.p
            className="mt-3 text-gray-300 max-w-md"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Fresh drops. Limited stock. Once it’s gone — it’s gone.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/products')}
            className="mt-6 px-8 py-3 bg-white text-black font-semibold uppercase tracking-widest text-sm rounded-full hover:bg-black hover:text-white transition"
          >
            Shop The Drop
          </motion.button>

        </div>
      </div>
    </motion.section>
  );
};

export default PromotionalBanner;
