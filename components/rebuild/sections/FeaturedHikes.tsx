"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { hikesSectionData, featuredHikesData } from "@/lib/data/home";

const categories = ["All", "Corporate & MICE", "Experiential", "Global Destinations"] as const;

export default function FeaturedHikes() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredHikes =
    activeCategory === "All"
      ? featuredHikesData
      : featuredHikesData.filter((h) => h.category === activeCategory);

  return (
    <section id="packages" className="tt-section bg-[#eef2f8]">
      <div className="tt-container space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="tt-badge">{hikesSectionData.badge}</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="tt-h2 text-[#0B1736]"
            >
              {hikesSectionData.heading}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="tt-body text-[#5a6474]"
            >
              {hikesSectionData.subheading}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link
              href={hikesSectionData.ctaHref}
              className="tt-btn tt-btn-light group"
            >
              <span>{hikesSectionData.ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4 text-[#193B9D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Category Tabs Switcher with Framer Motion layoutId */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 p-1.5 bg-white rounded-full border border-[#e2e8f0] w-fit shadow-xs overflow-x-auto max-w-full"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-5 py-2 text-sm font-semibold rounded-full transition-colors z-10 focus:outline-none ${
                  isActive ? "text-white" : "text-[#5a6474] hover:text-[#193B9D]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-[#193B9D] rounded-full z-[-1]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </motion.div>

        {/* Package Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredHikes.map((hike, idx) => (
              <motion.div
                key={hike.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="tt-card group flex flex-col h-full bg-white border border-[#e2e8f0] hover:shadow-xl transition-all duration-300"
              >
                {/* Image & Badge Overlay */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                  <Image
                    src={hike.image}
                    alt={hike.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#193B9D]/90 text-white backdrop-blur-md shadow-xs border border-white/20">
                      {hike.category}
                    </span>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-xs font-medium border border-white/20">
                    <Clock className="w-3.5 h-3.5 text-[#F4A300]" />
                    <span>{hike.days}</span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs text-[#F4A300] font-bold uppercase tracking-wider">
                      <MapPin className="w-3.5 h-3.5 text-[#193B9D]" />
                      <span>{hike.location}</span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-[#0B1736] group-hover:text-[#193B9D] transition-colors leading-snug">
                      {hike.name}
                    </h3>

                    <p className="text-sm text-[#5a6474] line-clamp-3 leading-relaxed">
                      {hike.blurb}
                    </p>

                    {/* Inclusions Tags */}
                    {hike.inclusions && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {hike.inclusions.slice(0, 4).map((inc) => (
                          <span
                            key={inc}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#eef2f8] text-[#193B9D] text-[11px] font-semibold"
                          >
                            <span className="w-1 h-1 rounded-full bg-[#193B9D]" />
                            {inc}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Footer Price & CTA */}
                  <div className="pt-4 border-t border-[#e2e8f0] flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-bold text-[#193B9D] uppercase tracking-wider">
                        Indicative Pricing
                      </div>
                      <span className="font-display font-bold text-lg sm:text-xl text-[#0B1736]">
                        {hike.price}
                      </span>
                      <span className="text-[11px] text-[#5a6474] ml-1 font-medium">
                        {hike.pricePeriod}
                      </span>
                    </div>

                    <Link
                      href={`/packages/${hike.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#193B9D] hover:text-[#F4A300] group/link transition-colors"
                    >
                      <span>Explore Package</span>
                      <ArrowUpRight className="w-4 h-4 text-[#F4A300] transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
