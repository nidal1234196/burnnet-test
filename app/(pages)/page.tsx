"use client";

import Hero from "@/components/pages/home/hero";
import Products from "@/components/pages/home/products";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import Demo from "@/components/pages/home/demo";
import WhyChooseUs from "@/components/pages/home/why_choose_us";
import Testimonials from "@/components/pages/home/testimonials";
import FAQSection from "@/components/pages/home/faq";
import FinalCTA from "@/components/pages/home/cta";

export default function Home() {

  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Hero Section */}
      <Hero />
      {/* Product Designs Section */}
      <Products />

      {/* How it Works Section */}
      <Demo />

      <WhyChooseUs />

      <Testimonials />

      <FAQSection />

      <FinalCTA/>
    </div>
  );
}
