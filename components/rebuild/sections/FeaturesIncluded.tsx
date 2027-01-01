"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Building2,
  ShieldCheck,
  Crown,
  Utensils,
  Users,
  Compass,
  Gem,
  FileCheck,
  HeartHandshake,
  Sparkles,
} from "lucide-react";
import { featuresSectionData } from "@/lib/data/home";

const iconMap = {
  Building2,
  ShieldCheck,
  Crown,
  Utensils,
  Users,
  Compass,
  Gem,
  FileCheck,
  HeartHandshake,
};

export default function FeaturesIncluded() {
  return (
    <section className="tt-section bg-gradient-to-b from-[#f8fafd] via-white to-[#f8fafd] overflow-hidden relative">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-[#193B9D]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#F4A300]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="tt-container relative z-10 space-y-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#193B9D]/10 border border-[#193B9D]/20 text-[#193B9D] text-xs font-bold uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F4A300]" />
            <span>{featuresSectionData.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="tt-h2 text-[#0B1736] tracking-tight"
          >
            {featuresSectionData.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="tt-body text-[#5a6474] text-base sm:text-lg leading-relaxed max-w-2xl"
          >
            {featuresSectionData.subheading}
          </motion.p>
        </div>

        {/* Split Section: 6 Boxes on Left & Tourist Image on Right (matching height) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* Left Column: 6 Feature Boxes (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {featuresSectionData.features.map((item, idx) => {
              const IconComponent = iconMap[item.icon as keyof typeof iconMap] || Compass;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  whileHover={{ y: -4 }}
                  className="group relative p-5 sm:p-6 rounded-2xl bg-white border border-[#e2e8f0] shadow-sm hover:shadow-md hover:border-[#193B9D]/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#193B9D] to-[#0B1736] flex items-center justify-center text-[#F4A300] shadow-xs group-hover:scale-105 group-hover:shadow-md transition-all duration-300">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#f1f5f9] text-[#193B9D] text-xs font-bold tracking-wide group-hover:bg-[#193B9D] group-hover:text-white transition-colors duration-300">
                        {item.stat}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base sm:text-lg text-[#0B1736] group-hover:text-[#193B9D] transition-colors duration-200">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#5a6474] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#f1f5f9] flex items-center gap-1.5 text-[11px] font-bold text-[#F4A300] uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F4A300]" />
                    {item.statLabel}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Tourist Image matching same height as 6 boxes */}
          <div className="lg:col-span-5 flex flex-col h-full min-h-[420px]">
            <motion.div
              initial={{ opacity: 0, x: 70 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full min-h-[420px] rounded-3xl overflow-hidden"
            >
              <Image
                src="/images/tourists_experience.jpg"
                alt="Toe Tripper Curated Experiential Travel & Happy Tourists"
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 1024px) 100vw, 42vw"
                priority
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}



