import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MoveRight, PhoneCall, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

import hero5 from "@/assets/banner.png";

// ⭐ SLIDE 2 (desktop + mobile)
import hero2 from "@/assets/3.png";
import hero2mobile from "@/assets/5.jpeg";

// ⭐ SLIDE 3 (desktop + mobile)
import hero3 from "@/assets/back.jpeg";
import hero3mobile from "@/assets/backgound.png";

import hero5mobile from "@/assets/banner.png";

// ⭐ SLIDE 4 (desktop + mobile)
import hero4desktop from "@/assets/7.png";
import hero4mobile from "@/assets/giftingmobile.png";

import hero1 from "@/assets/hero5.png";
import { motion } from "framer-motion";

const sliderData = [
  {
    id: 1,
    showText: true,
    title: "Wear Your Identity",
    subtitle: "TDA Collections",
    description:
      "Premium streetwear crafted for everyday confidence. Oversized fits, bold prints, and drops you don’t want to miss.",
    ctaText: "Shop Collection",
    image: hero1,
  },

  // SLIDE 2 — VISUAL DROP
  {
    id: 2,
    showText: false,
    image: {
      desktop: hero2,
      mobile: hero2mobile,
    },
  },

  // SLIDE 3 — BACK VIEW / LOOKBOOK
  {
    id: 3,
    showText: false,
    image: {
      desktop: hero3,
      mobile: hero3mobile,
    },
  },

  // SLIDE 4 — GIFTING / DROPS
  {
    id: 4,
    showText: false,
    image: {
      desktop: hero4desktop,
      mobile: hero4mobile,
    },
  },

  // SLIDE 5 — BULK / EVENTS
  {
    id: 5,
    showText: true,
    title: "Bulk Orders & Custom Drops",
    subtitle: "Perfect for Teams, Events & Brands",
    description:
      "From college fests to corporate merch — bulk orders with premium quality, custom branding and priority dispatch.",
    ctaText: "Order in Bulk",
    image: {
      desktop: hero5,
      mobile: hero5mobile,
    },
  },
];


const CuratedGiftingHero = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (i: number) => {
    setCurrentSlide(i);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => goToSlide((currentSlide + 1) % sliderData.length);
  const prevSlide = () =>
    goToSlide((currentSlide - 1 + sliderData.length) % sliderData.length);

  const data = sliderData[currentSlide];

  // ⭐ Detect mobile
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  // ⭐ Choose correct image (desktop vs mobile)
  const slideImage =
    typeof data.image === "string"
      ? data.image
      : isMobile
      ? data.image.mobile
      : data.image.desktop;

  // ⭐ CORRECT IMAGE FITTING RULES
  const shouldCover =
    currentSlide === 0 || // Slide 1
    currentSlide === 1 || // Slide 2
    currentSlide === 4;   // Slide 5

  return (
    <section className="relative min-h-[78vh] md:min-h-[90vh] overflow-hidden flex items-center">

      {/* ===== BACKGROUND ===== */}
      <div className="absolute inset-0 z-0">

        {/* Slide 2 blur overlay */}
        {currentSlide === 1 && (
          <motion.img
            src={slideImage}
            alt="blur-bg"
            className="absolute inset-0 w-full h-full object-cover blur-2xl scale-125 opacity-60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          />
        )}

        {/* ⭐ MAIN IMAGE */}
        <motion.img
          src={slideImage}
          alt="Slide"
          className={`
            relative z-10 w-full h-full
            ${
              currentSlide === 1
                ? "object-cover"
                : isMobile
                ? shouldCover
                  ? "object-cover"
                  : "object-contain"
                : "object-cover"
            }
            brightness-[0.88] contrast-[1.06]
          `}
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
      </div>

      {/* ===== GRADIENTS ===== */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute top-0 w-full h-[140px] bg-gradient-to-b from-black/80 to-transparent" />
        <div className="absolute bottom-0 w-full h-[160px] bg-gradient-to-t from-black/85 to-transparent" />
        <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-[#d4a017aa] to-[#d4a01733]" />
        <div className="absolute right-0 top-0 h-full w-[3px] bg-gradient-to-b from-[#d4a017aa] to-[#d4a01733]" />
      </div>

      {/* ===== TEXT FOR SLIDE 1 & 5 ===== */}
      {data.showText && (
        <div className="relative z-20 container mx-auto px-6 max-w-3xl text-center">
          <motion.div whileHover={{ scale: 1.05 }}>
            <Button
              size="sm"
              className="gap-2 bg-black hover:bg-neutral-800 hover:bg-[#b88d15] text-white px-5 py-2 rounded-full shadow-xl tracking-wide"
            >
              Premium Collection <MoveRight className="w-4 h-4" />
            </Button>
          </motion.div>

          <div className="mt-7 space-y-4">
            <h3 className="text-[#FFE9B2] text-lg md:text-2xl font-medium tracking-wider drop-shadow">
              {data.subtitle}
            </h3>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight drop-shadow-2xl">
              {data.title}
            </h1>
            <p className="text-gray-200 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              {data.description}
            </p>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-4">
            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                className="gap-2 bg-white text-[#3A2E21] hover:bg-gray-100 px-7 py-4 rounded-xl font-semibold shadow"
                onClick={() => navigate("/contact")}
              >
                Enquire Now <PhoneCall className="w-4 h-4" />
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                className="gap-2 bg-black hover:bg-neutral-800 hover:bg-[#b88d15] text-white px-7 py-4 rounded-xl font-semibold shadow-lg"
                onClick={() => navigate("/products")}
              >
                {data.ctaText} <ShoppingCart className="w-4 h-4" />
              </Button>
            </motion.div>
          </div>

          <p className="mt-6 text-gray-300 italic text-sm">
            “Designed to be worn. Built to stand out.”
          </p>
        </div>
      )}

      {/* DOTS */}
      <div className="absolute bottom-14 left-0 right-0 flex justify-center z-40">
        <div className="flex space-x-2">
          {sliderData.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`rounded-full transition-all duration-300 ${
                i === currentSlide ? "w-7 h-3 bg-black hover:bg-neutral-800" : "w-3 h-3 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ARROWS */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-40 bg-black/30 hover:bg-black/55 text-white p-3 rounded-full backdrop-blur-sm"
      >
        <MoveRight className="w-5 h-5 rotate-180" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-40 bg-black/30 hover:bg-black/55 text-white p-3 rounded-full backdrop-blur-sm"
      >
        <MoveRight className="w-5 h-5" />
      </button>

    </section>
  );
};

export default CuratedGiftingHero;
