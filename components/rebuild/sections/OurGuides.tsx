"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Award, FileText } from "lucide-react";
import { guidesSectionData } from "@/lib/data/home";

export default function OurGuides() {
  return (
    <section className="tt-section bg-white">
      <div className="tt-container space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="tt-badge">{guidesSectionData.badge}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="tt-h2 text-[#0B1736]"
          >
            {guidesSectionData.heading}
          </motion.h2>
        </div>

        {/* Content Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-base sm:text-lg text-[#1c1c1a] leading-relaxed">
              {guidesSectionData.paragraph1}
            </p>
            <p className="text-base sm:text-lg text-[#5a6474] leading-relaxed">
              {guidesSectionData.paragraph2}
            </p>

            {/* Guide Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#eef2f8] border border-[#e2e8f0] flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#193B9D] text-[#F4A300]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#0B1736]">
                    {guidesSectionData.highlights[0].title}
                  </h4>
                  <p className="text-xs text-[#5a6474] mt-1">
                    {guidesSectionData.highlights[0].desc}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#eef2f8] border border-[#e2e8f0] flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#193B9D] text-[#F4A300]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#0B1736]">
                    {guidesSectionData.highlights[1].title}
                  </h4>
                  <p className="text-xs text-[#5a6474] mt-1">
                    {guidesSectionData.highlights[1].desc}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Lead Guide Card Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 25 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="tt-card relative bg-[#eef2f8] border border-[#e2e8f0] overflow-hidden p-6 space-y-6">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-200">
                <Image
                  src={guidesSectionData.leadGuide.image}
                  alt={guidesSectionData.leadGuide.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute top-3 left-3 px-3.5 py-1 rounded-full bg-[#193B9D] text-white text-xs font-semibold flex items-center gap-1.5 shadow-md">
                  <Award className="w-3.5 h-3.5 text-[#F4A300]" />
                  <span>{guidesSectionData.leadGuide.badge}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-bold text-2xl text-[#0B1736]">
                  {guidesSectionData.leadGuide.name}
                </h3>
                <p className="text-sm font-bold text-[#F4A300]">
                  {guidesSectionData.leadGuide.role}
                </p>
                <p className="text-sm text-[#5a6474]">
                  {guidesSectionData.leadGuide.bio}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
