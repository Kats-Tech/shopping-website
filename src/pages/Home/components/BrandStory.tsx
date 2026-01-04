import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import hero1 from "@/assets/hero1.png";
import hero2 from "@/assets/hero3.jpg";
import hero3 from "@/assets/hero4.jpg";
import hero4 from "@/assets/hero5.jpg";
import hero5 from "@/assets/banner.png";

/* ===============================
   TDA COLLECTIONS — BRAND STORY
================================ */

const timelineData = [
  {
    year: "2015",
    title: "The Idea",
    description:
      "TDA Collections started as a simple idea — create everyday streetwear that feels bold, expressive and affordable.",
    image: hero1,
  },
  {
    year: "2017",
    title: "First Drop",
    description:
      "Our first limited drop launched online. Minimal designs, strong fits — and instant community love.",
    image: hero2,
  },
  {
    year: "2019",
    title: "Community Growth",
    description:
      "From college campuses to social feeds — TDA became a go-to brand for Gen-Z fashion enthusiasts.",
    image: hero3,
  },
  {
    year: "2021",
    title: "Streetwear Identity",
    description:
      "Oversized fits, graphic tees, hoodies and everyday essentials defined our streetwear DNA.",
    image: hero4,
  },
  {
    year: "2023",
    title: "Online Expansion",
    description:
      "With a strong digital presence, we scaled drops, improved quality and streamlined nationwide delivery.",
    image: hero5,
  },
  {
    year: "2025",
    title: "TDA Today",
    description:
      "TDA Collections stands for confidence, culture and comfort — fashion designed for everyday expression.",
    image: hero1,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: i * 0.08 },
  }),
};

const BrandStory: React.FC = () => {
  return (
    <section className="relative bg-[#F2F2F2] border-t border-black/10 overflow-hidden">

      {/* Soft floating blobs */}
      <motion.div
        className="absolute top-12 left-12 w-40 h-40 bg-black/10 rounded-full blur-3xl opacity-40"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-12 right-12 w-48 h-48 bg-black/10 rounded-full blur-3xl opacity-40"
        animate={{ y: [0, 18, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-14"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div
            variants={fadeUp}
            custom={0}
            className="inline-flex items-center justify-center px-4 py-1 rounded-full bg-white shadow border border-black/10"
          >
            <span className="text-sm font-medium text-black">
              Our Journey
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-6 text-3xl md:text-4xl lg:text-5xl font-extrabold text-black tracking-tight"
          >
            The <span className="underline decoration-4 decoration-black">
              TDA
            </span>{" "}
            Story
          </motion.h2>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-4 text-base md:text-lg text-black/70 max-w-2xl mx-auto leading-relaxed"
          >
            Built for the streets, inspired by culture — TDA Collections is about
            expressing yourself through effortless fashion.
          </motion.p>
        </motion.div>

        {/* Timeline Carousel */}
        <div className="relative">
          <Carousel
            opts={{
              align: "center",
              loop: false,
              dragFree: true,
              slidesToScroll: 1,
              containScroll: "trimSnaps",
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {timelineData.map((item, idx) => (
                <CarouselItem
                  key={idx}
                  className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <motion.div
                    custom={idx}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                    className="p-2"
                  >
                    <Card className="relative overflow-hidden border border-black/10 shadow-lg rounded-3xl bg-white">

                      <div className="h-40 md:h-44 lg:h-48 w-full overflow-hidden rounded-t-3xl">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>

                      <CardContent className="p-6">

                        <div className="flex items-center justify-center -mt-10 mb-4">
                          <motion.div
                            className="h-14 w-14 rounded-full bg-black text-white flex items-center justify-center font-semibold shadow border-2 border-white"
                            initial={{ scale: 0.7, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                          >
                            {item.year}
                          </motion.div>
                        </div>

                        <h3 className="text-lg md:text-xl font-semibold text-black text-center mb-2">
                          {item.title}
                        </h3>

                        <p className="text-sm md:text-base text-black/70 leading-relaxed text-center">
                          {item.description}
                        </p>

                        <div className="mt-5 flex justify-center">
                          <div className="w-14 h-1 rounded-full bg-black" />
                        </div>

                      </CardContent>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* Footer CTA */}
        <motion.div
          className="mt-14 text-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.p
            variants={fadeUp}
            custom={0}
            className="text-sm text-black/70 max-w-xl mx-auto"
          >
            From limited drops to everyday essentials — we design clothing that
            moves with your lifestyle.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={1}
            className="mt-6 flex items-center justify-center gap-4"
          >
            <a
              href="/about"
              className="px-6 py-3 rounded-full bg-black hover:bg-gray-900 text-white font-semibold shadow transition"
            >
              About TDA
            </a>

            <a
              href="/products"
              className="px-6 py-3 rounded-full bg-white border border-black/30 text-black hover:bg-black hover:text-white transition shadow-sm"
            >
              Explore Collection
            </a>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default BrandStory;
