import React from 'react';

import CategoriesCarousel from './components/CategoriesCarousel';
import BestSellers from './components/BestSellers';
import NewArrivals from './components/NewArrivals';
import SpecialOffers from './components/SpecialOffers';
import InstagramCarousel from './components/InstagramCarousel';
import PromotionalBanner from './components/PromotionalBanner';
import BrandStory from './components/BrandStory';
import VideoTestimonial from './components/VideoTestimonial';

const Home = () => {
  return (
    <main className="min-h-screen bg-white">
      {/* HERO (Drops / Campaign Banner) */}
      <PromotionalBanner />

      {/* SHOP BY CATEGORY */}
      <CategoriesCarousel />

      {/* NEW DROPS */}
      <NewArrivals />

      {/* TRENDING NOW (was Best Sellers) */}
      <BestSellers />

      {/* LIMITED OFFERS / SALE */}
      <SpecialOffers />

      {/* BRAND VIDEO / CULTURE */}
      <VideoTestimonial />

      {/* SOCIAL PROOF */}
      <InstagramCarousel />

      {/* BRAND STORY / STREET CULTURE */}
      <BrandStory />
    </main>
  );
};

export default Home;
