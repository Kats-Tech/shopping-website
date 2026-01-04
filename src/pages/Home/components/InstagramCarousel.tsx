import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/integrations/supabase/client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';

interface InstagramPost {
  id: string;
  embed_html: string;
  caption: string;
}

const InstagramCarousel = () => {
  const [instagramPosts, setInstagramPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [api, setApi] = useState<CarouselApi | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    fetchInstagramPosts();
  }, []);

  const fetchInstagramPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('instagram_posts')
        .select('id, embed_html, caption')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setInstagramPosts(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Auto scroll
  useEffect(() => {
    if (!api) return;

    intervalRef.current = setInterval(() => {
      api.scrollNext();
    }, 3500);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [api]);

  // Instagram embed script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '//www.instagram.com/embed.js';
    script.async = true;
    script.onload = () => {
      // @ts-ignore
      window.instgrm?.Embeds.process();
    };
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, [instagramPosts]);

  if (!loading && instagramPosts.length === 0) return null;

  return (
    <section className="py-20 bg-[#0F0F0F] text-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-6 py-2 rounded-full bg-white/10 text-sm font-semibold tracking-wide mb-5">
            COMMUNITY SPOTLIGHT
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Spotted on <span className="text-white/60">Instagram</span>
          </h2>

          <p className="mt-4 text-white/60 max-w-2xl mx-auto">
            Real people. Real fits. Real street energy.
          </p>
        </motion.div>

        {/* CAROUSEL */}
        <div className="max-w-6xl mx-auto">
          <Carousel
            setApi={setApi}
            opts={{ loop: true, align: 'start' }}
            className="w-full"
            onMouseEnter={() => intervalRef.current && clearInterval(intervalRef.current)}
            onMouseLeave={() => {
              intervalRef.current = setInterval(() => api?.scrollNext(), 3500);
            }}
          >
            <CarouselContent>
              {instagramPosts.map((post) => (
                <CarouselItem
                  key={post.id}
                  className="basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="bg-[#161616] rounded-2xl overflow-hidden border border-white/10 mx-2"
                  >
                    <div
                      className="aspect-square"
                      dangerouslySetInnerHTML={{ __html: post.embed_html }}
                    />

                    <div className="p-4">
                      <p className="text-sm text-white/70 line-clamp-2">
                        {post.caption}
                      </p>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious className="left-2 bg-black/60 text-white border-white/10" />
            <CarouselNext className="right-2 bg-black/60 text-white border-white/10" />
          </Carousel>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://www.instagram.com/tdacollections"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white font-semibold hover:opacity-80 transition"
          >
            Follow @tdacollections →
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramCarousel;
