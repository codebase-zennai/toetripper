"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, Star } from "lucide-react";
import { heroData } from "@/lib/data/home";
import HeroButton from "@/components/rebuild/ui/HeroButton";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#0B1736]">
      {/* Background Image Container with Subtle Animated Zoom */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#0B1736]">
        <motion.div
          className="absolute -inset-[5%] w-[110%] h-[110%]"
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.07, 1] }}
          transition={{
            duration: 16,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        >
          <Image
            src="/home/hero-bg.png"
            alt="Scenic mountain peaks with birds soaring - Toe Tripper"
            fill
            priority
            quality={82}
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, (max-width: 1920px) 100vw, 1920px"
          />
        </motion.div>

        {/* Subtle gradient dark overlays for optimal typography contrast */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-[#0B1736] via-[#0B1736]/45 to-black/35 pointer-events-none" />
        <div className="absolute inset-0 z-[2] bg-[#0B1736]/20 mix-blend-multiply pointer-events-none" />
      </div>

      {/* Hero Content Overlay */}
      <div className="tt-container relative z-10 text-white">
        <div className="max-w-3xl space-y-6">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-semibold text-white shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F4A300] animate-pulse" />
              {heroData.eyebrow}
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.215, 0.61, 0.355, 1] }}
            className="font-display font-bold text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-[1.05]"
          >
            {heroData.heading}
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="pt-10 sm:text-xl text-[#f8f9fa]/90 font-normal max-w-2xl leading-relaxed"
          >
            {heroData.subheading}
          </motion.p>

          {/* Interactive Chips / Filters */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-2.5 pt-2"
          >
            {heroData.chips.map((chip) => (
              <span
                key={chip}
                className="px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-xs sm:text-sm text-white font-medium hover:bg-white/20 transition-colors cursor-default"
              >
                {chip}
              </span>
            ))}
          </motion.div> */}

          {/* CTA Button Group */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center gap-5 pt-10"
          >
            <HeroButton text={heroData.primaryCta.label} url={heroData.primaryCta.href} />
            <HeroButton text={heroData.secondaryCta.label} url={heroData.secondaryCta.href} />
          </motion.div>
        </div>

        {/* Floating Stats Pill Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-4 bottom-4 hidden lg:flex items-center gap-6 p-4 rounded-2xl bg-[#0B1736]/70 backdrop-blur-lg border border-white/20 shadow-2xl"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#193B9D] flex items-center justify-center text-white">
              <Compass className="w-5 h-5 text-[#F4A300]" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Effortless Travel</div>
              <div className="text-xs text-[#a0aec0]">10K+ Happy Customers</div>
            </div>
          </div>
          <div className="w-[1px] h-8 bg-white/20" />
          <div className="flex items-center gap-2">
            <div className="flex text-[#F4A300]">
              <Star className="w-4 h-4 fill-current" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">10,000+ Journeys</div>
              <div className="text-xs text-[#a0aec0]">16+ Years of Experience</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
