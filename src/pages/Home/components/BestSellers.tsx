/** UPDATED BEST SELLERS — GEN Z STREETWEAR **/
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Flame, Star } from "lucide-react";
import { motion } from "framer-motion";
import ProductCard from "../../../components/ProductCard";
import QuickViewModal from "../../../components/QuickViewModal";
import { supabase } from "@/integrations/supabase/client";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const staggerContainer = {
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemFade = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const BestSellers = () => {
  const navigate = useNavigate();

  const [bestSellers, setBestSellers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);

  const [quickViewProduct, setQuickViewProduct] = useState<any | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const [lastManualAction, setLastManualAction] = useState(0);

  useEffect(() => {
    fetchBestSellers();
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (bestSellers.length > itemsPerView) {
      const interval = setInterval(() => {
        if (Date.now() - lastManualAction < 10000) return;
        setCurrentIndex((prev) =>
          prev >= bestSellers.length - itemsPerView ? 0 : prev + 1
        );
      }, 4500);

      return () => clearInterval(interval);
    }
  }, [bestSellers, itemsPerView, lastManualAction]);

  const fetchBestSellers = async () => {
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("is_bestseller", true)
        .eq("is_active", true)
        .limit(12);

      if (error) throw error;
      setBestSellers(data || []);
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleResize = () => {
    if (window.innerWidth < 640) setItemsPerView(1);
    else if (window.innerWidth < 768) setItemsPerView(2);
    else if (window.innerWidth < 1024) setItemsPerView(3);
    else setItemsPerView(4);
  };

  const nextSlide = () => {
    if (currentIndex < bestSellers.length - itemsPerView) {
      setCurrentIndex(currentIndex + 1);
      setLastManualAction(Date.now());
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setLastManualAction(Date.now());
    }
  };

  const canGoNext = currentIndex < bestSellers.length - itemsPerView;
  const canGoPrev = currentIndex > 0;

  const handleQuickView = (product: any) => {
    setQuickViewProduct({
      ...product,
      image: product.images?.[0] || "/placeholder.svg",
      slug: product.sku || product.id,
    });
    setIsQuickViewOpen(true);
  };

  const closeQuickView = () => {
    setIsQuickViewOpen(false);
    setQuickViewProduct(null);
  };

  const handleViewDetail = (product: any) => {
    navigate(`/product/${product.sku || product.id}`);
  };

  return (
    <section className="pt-24 pb-20 bg-[#0F0F0F] relative overflow-hidden">

      {/* subtle gradient top */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/10 to-transparent" />

      {/* Heading */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-2 mb-3">
          <Flame className="w-6 h-6 text-white" />
          <span className="uppercase tracking-widest text-xs text-white/60">
            TDA Collections
          </span>
        </div>

   <h2
  className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
  style={{ fontFamily: "Inter, system-ui, sans-serif" }}
>
  Trending Now
</h2>

<p className="text-white/70 text-sm md:text-base mt-3">
  What everyone’s wearing right now 🔥
</p>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 relative">

        {/* Arrow Controls */}
        {!loading && bestSellers.length > itemsPerView && (
          <motion.div
            className="flex justify-between mb-10"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
          >
            <button
              onClick={prevSlide}
              disabled={!canGoPrev}
              className={`p-3 rounded-full border transition ${
                canGoPrev
                  ? "border-white/40 text-white hover:bg-white hover:text-black"
                  : "border-white/10 text-white/20 cursor-not-allowed"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={nextSlide}
              disabled={!canGoNext}
              className={`p-3 rounded-full border transition ${
                canGoNext
                  ? "border-white/40 text-white hover:bg-white hover:text-black"
                  : "border-white/10 text-white/20 cursor-not-allowed"
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {/* Carousel */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="overflow-hidden"
        >
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[360px] bg-white/10 rounded-2xl animate-pulse"
                />
              ))}
            </div>
          ) : bestSellers.length > 0 ? (
            <div
              className="flex transition-transform duration-500"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
              }}
            >
              {bestSellers.map((product) => (
                <motion.div
                  variants={itemFade}
                  key={product.id}
                  className="px-3 w-full sm:w-1/2 lg:w-1/4 flex-shrink-0"
                >
                  <div
                    className="bg-white rounded-2xl 
                               shadow-[0_8px_28px_rgba(0,0,0,0.25)]
                               hover:shadow-[0_14px_40px_rgba(0,0,0,0.35)]
                               p-5 h-[390px]
                               transition-all hover:-translate-y-2 hover:scale-[1.02]"
                  >
                    <ProductCard
                      product={{
                        ...product,
                        image: product.images?.[0] || "/placeholder.svg",
                        slug: product.sku || product.id,
                      }}
                      onQuickView={() => handleQuickView(product)}
                      onViewDetail={() => handleViewDetail(product)}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              className="text-center py-16"
              variants={fadeUp}
            >
              <Star className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/50">No trending products yet</p>
            </motion.div>
          )}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-14"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
        >
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/products")}
            className="bg-white text-black px-10 py-4 rounded-full 
                       font-semibold tracking-wide shadow-xl hover:bg-gray-200 transition"
          >
            View All Products
          </motion.button>
        </motion.div>
      </div>

      {/* Quick View */}
      {isQuickViewOpen && quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          isOpen={isQuickViewOpen}
          onClose={closeQuickView}
        />
      )}
    </section>
  );
};

export default BestSellers;
