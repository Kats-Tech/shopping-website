import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Star, Award, Zap, Clock, Users } from "lucide-react";
import { motion } from "framer-motion";
import dropImage from "../../../assets/hero5.png"; // use fashion hero image

const HeroDropShowcase = () => {
  return (
    <motion.section
      className="py-16 md:py-24 bg-[#ECECEC] relative overflow-hidden"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 0.55, 0.35, 0.9] }}
    >
      {/* Background Blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-10 right-10 w-[420px] h-[420px] bg-black/10 rounded-full blur-3xl"
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 16, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 left-10 w-[380px] h-[380px] bg-black/5 rounded-full blur-2xl"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* IMAGE */}
          <motion.div
            className="w-full lg:w-1/2 flex justify-center"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-3xl overflow-hidden border-[10px] border-white shadow-2xl">
              <img
                src={dropImage}
                alt="TDA Drop"
                className="w-full aspect-[4/5] object-cover"
              />

              {/* BADGE — LIMITED DROP */}
              <div className="absolute top-4 right-4 bg-black text-white px-5 py-2 rounded-full text-sm font-semibold rotate-2">
                <Award className="inline w-4 h-4 mr-1" />
                Limited Drop
              </div>

              {/* BADGE — PREMIUM */}
              <div className="absolute bottom-4 left-4 bg-white text-black px-5 py-2 rounded-full text-sm font-semibold -rotate-2 shadow">
                Premium Fabric
              </div>
            </div>
          </motion.div>

          {/* TEXT */}
          <motion.div
            className="w-full lg:w-1/2 space-y-8"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* PILL */}
            <div className="inline-flex items-center bg-black text-white px-4 py-1.5 rounded-full text-sm font-semibold">
              Streetwear Drop
            </div>

            {/* TITLE */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              TDA <span className="text-black/60">Signature</span> Drop
            </h2>

            {/* RATING */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-black fill-current" />
              ))}
              <span className="ml-2 text-gray-600 font-medium">
                4.9 (1.2k+ fits)
              </span>
            </div>

            {/* DESCRIPTION */}
            <p className="text-lg text-gray-700 leading-relaxed">
              Built for confidence. Designed for the streets.  
              Every piece in this drop is crafted with premium fabric,
              oversized silhouettes and culture-first attitude.
            </p>

            {/* FEATURES */}
            <div className="grid grid-cols-2 gap-4">
              <Feature icon={<Zap />} title="Bold Fit" subtitle="Oversized cut" />
              <Feature icon={<Award />} title="Premium" subtitle="Heavy GSM" />
              <Feature icon={<Clock />} title="Limited" subtitle="Few units only" />
              <Feature icon={<Users />} title="Community" subtitle="Street culture" />
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/products"
                className="flex-1 bg-black text-white px-8 py-4 rounded-full font-semibold text-lg shadow flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Shop Drop
              </Link>

              <Link
                to="/products"
                className="border-2 border-black text-black hover:bg-black hover:text-white px-8 py-4 rounded-full font-semibold text-lg transition"
              >
                View All Styles
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

const Feature = ({ icon, title, subtitle }: any) => (
  <div className="flex items-center bg-white p-4 rounded-xl border shadow-sm">
    <div className="bg-black/5 p-3 rounded-lg mr-3">{icon}</div>
    <div>
      <p className="font-bold">{title}</p>
      <p className="text-sm text-gray-600">{subtitle}</p>
    </div>
  </div>
);

export default HeroDropShowcase;
