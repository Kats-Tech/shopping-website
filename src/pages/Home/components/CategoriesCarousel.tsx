import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useStore } from "../../../store/useStore";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Flame,
  Star,
  Package,
  Zap,
} from "lucide-react";

const CategoriesCarousel = () => {
  const { setSelectedCategory } = useStore();
  const navigate = useNavigate();

  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Touch / drag
  const [touchStart, setTouchStart] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("is_active", true);

      if (error) throw error;

      const categoriesWithCounts = await Promise.all(
        (data || []).map(async (category) => {
          const { count } = await supabase
            .from("products")
            .select("*", { count: "exact", head: true })
            .eq("category_id", category.id)
            .eq("is_active", true);

          return { ...category, productCount: count || 0 };
        })
      );

      setCategories(
        categoriesWithCounts.sort((a, b) => b.productCount - a.productCount)
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    navigate("/products");
  };

  const itemsPerView = window.innerWidth < 768 ? 2 : 4;
  const maxIndex = Math.max(0, categories.length - itemsPerView);

  const nextSlide = () =>
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));

  const prevSlide = () =>
    setCurrentIndex((prev) => Math.max(prev - 1, 0));

  // TOUCH / DRAG (unchanged)
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setIsDragging(true);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    setDragOffset(touchStart - e.targetTouches[0].clientX);
  };
  const handleTouchEnd = () => {
    setIsDragging(false);
    if (Math.abs(dragOffset) > 50) {
      dragOffset > 0 ? nextSlide() : prevSlide();
    }
    setDragOffset(0);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setTouchStart(e.clientX);
    setIsDragging(true);
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setDragOffset(touchStart - e.clientX);
  };
  const handleMouseUp = () => {
    setIsDragging(false);
    if (Math.abs(dragOffset) > 50) {
      dragOffset > 0 ? nextSlide() : prevSlide();
    }
    setDragOffset(0);
  };

  // ICONS (fashion-style)
  const getCategoryIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes("new") || n.includes("drop")) return Flame;
    if (n.includes("oversized")) return Package;
    if (n.includes("graphic")) return Zap;
    if (n.includes("limited")) return Star;
    return Sparkles;
  };

  return (
    <section className="py-20 bg-[#F5F5F4] relative">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black tracking-tight">
            Shop by Collection
          </h2>
          <p className="text-gray-600 mt-3 text-base md:text-lg">
            Curated drops for every vibe.
          </p>
        </motion.div>

        {/* NAV */}
        <div className="flex items-center justify-between mb-10">
          <button
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className={`p-3 rounded-full border border-black transition ${
              currentIndex === 0
                ? "opacity-30 cursor-not-allowed"
                : "hover:bg-black hover:text-white"
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextSlide}
            disabled={currentIndex >= maxIndex}
            className={`p-3 rounded-full border border-black transition ${
              currentIndex >= maxIndex
                ? "opacity-30 cursor-not-allowed"
                : "hover:bg-black hover:text-white"
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* CAROUSEL */}
        <div
          ref={carouselRef}
          className="overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <motion.div
            className="flex transition-transform duration-500"
            style={{
              transform: `translateX(calc(-${
                currentIndex * (100 / itemsPerView)
              }% - ${dragOffset}px))`,
              cursor: isDragging ? "grabbing" : "grab",
            }}
          >
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="w-1/2 md:w-1/4 px-3 flex-shrink-0">
                    <div className="aspect-square bg-gray-200 rounded-xl animate-pulse" />
                  </div>
                ))
              : categories.map((category) => {
                  const Icon = getCategoryIcon(category.name);
                  return (
                    <div
                      key={category.id}
                      className="w-1/2 md:w-1/4 px-3 flex-shrink-0"
                    >
                      <button
                        onClick={() => handleCategoryClick(category.name)}
                        className="w-full text-left group"
                      >
                        <motion.div
                          className="aspect-square rounded-xl bg-white border border-gray-200
                                     flex items-center justify-center shadow-sm
                                     group-hover:shadow-xl transition"
                          whileHover={{ y: -6 }}
                        >
                          {category.image_url ? (
                            <img
                              src={category.image_url}
                              alt={category.name}
                              className="w-full h-full object-cover rounded-xl"
                            />
                          ) : (
                            <Icon className="w-10 h-10 text-black" />
                          )}
                        </motion.div>

                        <h3 className="mt-4 text-lg font-semibold text-black">
                          {category.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {category.productCount} styles
                        </p>
                      </button>
                    </div>
                  );
                })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CategoriesCarousel;
