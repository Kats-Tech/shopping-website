"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Layers, Flame, Users, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AboutUsSection = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-white text-black overflow-hidden">

      {/* ===================== */}
      {/* HERO / INTRO */}
      {/* ===================== */}
      <div className="max-w-6xl mx-auto px-6 py-24 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight"
        >
          We Don’t Follow Trends.
          <br />
          <span className="text-black/40">We Build Culture.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 text-lg text-black/70 max-w-2xl mx-auto"
        >
          TDA Collections is a streetwear label built for people who move
          different, think louder, and wear their identity unapologetically.
        </motion.p>
      </div>

      {/* ===================== */}
      {/* BRAND PHILOSOPHY */}
      {/* ===================== */}
      <div className="bg-[#F5F5F5] py-24">
        <div className="max-w-5xl mx-auto px-6">
          <SectionTitle title="Brand Philosophy" />

          <div className="space-y-6 text-xl font-medium leading-relaxed">
            <p>We don’t chase hype.</p>
            <p>We don’t mass-produce identity.</p>
            <p className="text-black/80">
              Every piece we release represents confidence, discipline,
              and self-belief. Clothing should speak before you do.
            </p>
            <p className="uppercase tracking-wide text-black font-bold">
              This isn’t fashion. This is mindset.
            </p>
          </div>
        </div>
      </div>

      {/* ===================== */}
      {/* DESIGN & FIT */}
      {/* ===================== */}
      <div className="py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <SectionTitle title="Design & Fit Philosophy" />
            <p className="text-black/70 text-lg mt-6">
              Our silhouettes are intentional. Heavy fabrics. Structured fits.
              Clean graphics. Zero compromise.
            </p>

            <ul className="mt-8 space-y-4 text-black/80">
              <li>• Heavy GSM premium fabrics</li>
              <li>• Oversized & structured street fits</li>
              <li>• Fade-resistant prints</li>
              <li>• Designed for everyday dominance</li>
            </ul>

            <p className="mt-6 text-sm uppercase tracking-wider text-black/60">
              Pro Tip: For an oversized street look, size up.
            </p>
          </div>

          <FeatureGrid />
        </div>
      </div>

      {/* ===================== */}
      {/* DROP CULTURE */}
      {/* ===================== */}
      <div className="bg-black text-white py-24">
        <div className="max-w-5xl mx-auto px-6">
          <SectionTitle title="Drop Culture" inverted />

          <p className="text-white/80 text-lg mt-6 max-w-3xl">
            We release in limited drops. No restocks. No repeats.
            When it’s gone — it stays gone.
          </p>

          <div className="mt-10 grid sm:grid-cols-3 gap-6 text-center">
            <DropStat label="Limited Quantities" />
            <DropStat label="No Restocks" />
            <DropStat label="Future > Past" />
          </div>
        </div>
      </div>

      {/* ===================== */}
      {/* COMMUNITY */}
      {/* ===================== */}
      <div className="py-24 bg-[#FAFAFA]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <SectionTitle title="Community Over Customers" />

          <p className="mt-6 text-black/70 max-w-3xl mx-auto text-lg">
            TDA is worn by creators, athletes, builders, and people
            who choose progress over approval.
          </p>

          <div className="mt-12 grid sm:grid-cols-3 gap-8">
            <CommunityCard title="10K+ Community" />
            <CommunityCard title="Creator Driven" />
            <CommunityCard title="Built Together" />
          </div>
        </div>
      </div>

      {/* ===================== */}
      {/* FOUNDER / VISION */}
      {/* ===================== */}
      <div className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <SectionTitle title="Behind The Brand" />

          <p className="mt-6 text-lg text-black/75 leading-relaxed">
            TDA Collections started with one simple idea:
            Make clothes we actually want to wear — and make them right.
          </p>

          <p className="mt-4 text-black/60">
            No shortcuts. No pretending. Just consistent execution.
          </p>
        </div>
      </div>

      {/* ===================== */}
      {/* RESPONSIBILITY */}
      {/* ===================== */}
      <div className="bg-[#F5F5F5] py-24">
        <div className="max-w-5xl mx-auto px-6">
          <SectionTitle title="Responsibility" />

          <p className="mt-6 text-black/70 text-lg">
            We don’t overproduce. We don’t waste drops.
            Limited runs mean conscious creation — by design.
          </p>
        </div>
      </div>

      {/* ===================== */}
      {/* CLOSING CTA */}
      {/* ===================== */}
      <div className="py-24 text-center">
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-extrabold uppercase"
        >
          Built Different.
          <br />
          Worn Louder.
        </motion.h3>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/products")}
          className="mt-10 inline-flex items-center gap-3 px-10 py-4 bg-black text-white uppercase tracking-widest font-semibold"
        >
          Explore Drops <ArrowRight />
        </motion.button>
      </div>

    </section>
  );
};

export default AboutUsSection;

/* ===================== */
/* REUSABLE COMPONENTS */
/* ===================== */

const SectionTitle = ({ title, inverted = false }: { title: string; inverted?: boolean }) => (
  <h2
    className={`text-2xl md:text-3xl font-bold uppercase tracking-wide ${
      inverted ? "text-white" : "text-black"
    }`}
  >
    {title}
  </h2>
);

const FeatureGrid = () => (
  <div className="grid grid-cols-2 gap-6">
    <IconBox icon={<Layers />} text="Heavy GSM" />
    <IconBox icon={<Sparkles />} text="Clean Graphics" />
    <IconBox icon={<ShieldCheck />} text="Premium Stitching" />
    <IconBox icon={<Flame />} text="Street Ready" />
  </div>
);

const IconBox = ({ icon, text }: any) => (
  <div className="border border-black/10 p-6 flex flex-col items-center text-center">
    <div className="mb-3">{icon}</div>
    <span className="uppercase text-sm tracking-wider">{text}</span>
  </div>
);

const DropStat = ({ label }: { label: string }) => (
  <div className="border border-white/20 p-6 uppercase tracking-wider text-sm">
    {label}
  </div>
);

const CommunityCard = ({ title }: { title: string }) => (
  <div className="border border-black/10 p-8 uppercase tracking-wide text-sm bg-white">
    {title}
  </div>
);
