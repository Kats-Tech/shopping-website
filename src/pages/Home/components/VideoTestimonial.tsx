import React from "react";
import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";

const VideoTestimonial = () => {
  return (
    <section className="my-24 py-20 bg-[#F4F4F4] relative overflow-hidden">

      {/* Subtle street texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.08] bg-[radial-gradient(circle_at_center,#000_1px,transparent_1px)] bg-[size:18px_18px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto text-center"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1 text-xs uppercase tracking-widest bg-black text-white rounded-full mb-4">
            <PlayCircle className="w-4 h-4" />
            Community Proof
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-black">
            Worn. Styled. Approved.
          </h2>

          <p className="mt-4 text-black/70 text-base">
            Real people rocking TDA Collections — no scripts, no filters.
          </p>
        </motion.div>

        {/* VIDEO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="mt-16 max-w-5xl mx-auto"
        >
          <div
            className="
              relative pt-[56.25%] rounded-2xl overflow-hidden
              border border-black/20 shadow-[0_25px_80px_rgba(0,0,0,0.25)]
              bg-black
            "
          >
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/yycVNcishrE?si=ycukFASNFOx0JGbL"
              title="TDA Collections Community Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </motion.div>

        {/* MICRO COPY */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8 text-center text-sm text-black/60 uppercase tracking-wider"
        >
          This is not an ad — this is the culture.
        </motion.p>

      </div>
    </section>
  );
};

export default VideoTestimonial;
