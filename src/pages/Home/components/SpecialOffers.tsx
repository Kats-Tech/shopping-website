import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Tag,
  Copy,
  Clock,
  ArrowRight,
  Flame,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import heroImage from "@/assets/hero.png";

const SpecialOffers = () => {
  const navigate = useNavigate();
  const [coupons, setCoupons] = useState<any[]>([]);
  const [currentCouponIndex, setCurrentCouponIndex] = useState(0);

  useEffect(() => {
    fetchCoupons();
  }, []);

  useEffect(() => {
    if (coupons.length > 1) {
      const interval = setInterval(() => {
        setCurrentCouponIndex((prev) => (prev + 1) % coupons.length);
      }, 3500);
      return () => clearInterval(interval);
    }
  }, [coupons.length]);

  const fetchCoupons = async () => {
    const { data } = await supabase
      .from("coupons")
      .select("*")
      .eq("is_active", true)
      .gte("valid_until", new Date().toISOString())
      .order("created_at", { ascending: false })
      .limit(5);

    setCoupons(data || []);
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
  };

  const coupon = coupons[currentCouponIndex];

  return (
    <section className="py-20 bg-black relative overflow-hidden">

      {/* BACKGROUND */}
      <img
        src={heroImage}
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black" />

      <div className="relative max-w-7xl mx-auto px-6 z-10">

        {/* HEADER */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1 text-xs uppercase tracking-widest bg-white text-black rounded-full mb-4">
            <Flame className="w-4 h-4" />
            Limited Drop Codes
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
            Unlock The Drop
          </h2>

          <p className="text-gray-300 mt-3 max-w-xl mx-auto">
            Exclusive codes. Limited time. Once expired — gone forever.
          </p>
        </motion.div>

        {/* COUPON CARD */}
        {coupon && (
          <motion.div
            className="relative max-w-xl mx-auto bg-white/10 backdrop-blur-xl
                       border border-white/20 rounded-3xl p-10 text-center
                       shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Tag className="w-6 h-6 text-white" />
              <span className="text-4xl font-black tracking-widest text-white">
                {coupon.code}
              </span>
              <button onClick={() => copyToClipboard(coupon.code)}>
                <Copy className="w-5 h-5 text-white/70 hover:text-white" />
              </button>
            </div>

            <p className="text-gray-300 mb-4">
              {coupon.description}
            </p>

            <div className="flex items-center justify-center gap-2 text-sm text-gray-400 mb-8">
              <Clock className="w-4 h-4" />
              Ends on {new Date(coupon.valid_until).toLocaleDateString()}
            </div>

            {/* CTA */}
            <button
              onClick={() => navigate("/products")}
              className="group w-full py-4 bg-white text-black font-bold
                         uppercase tracking-widest rounded-full
                         hover:bg-black hover:text-white transition"
            >
              Shop The Drop
              <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition" />
            </button>

            {/* NAV */}
            {coupons.length > 1 && (
              <div className="flex justify-between mt-6">
                <button
                  onClick={() =>
                    setCurrentCouponIndex(
                      (prev) => (prev - 1 + coupons.length) % coupons.length
                    )
                  }
                  className="p-2 border border-white/30 rounded-full text-white hover:bg-white/10"
                >
                  <ChevronLeft />
                </button>

                <button
                  onClick={() =>
                    setCurrentCouponIndex(
                      (prev) => (prev + 1) % coupons.length
                    )
                  }
                  className="p-2 border border-white/30 rounded-full text-white hover:bg-white/10"
                >
                  <ChevronRight />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default SpecialOffers;
