"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { journalSectionData } from "@/lib/data/home";

export default function JournalPreviewSection() {
  return (
    <section className="tt-section bg-[#eef2f8]">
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
              <span className="tt-badge">{journalSectionData.badge}</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="tt-h2 text-[#0B1736]"
            >
              {journalSectionData.heading}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="tt-body text-[#5a6474]"
            >
              {journalSectionData.subheading}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link
              href={journalSectionData.ctaHref}
              className="tt-btn tt-btn-light group"
            >
              <span>{journalSectionData.ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4 text-[#193B9D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Journal Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {journalSectionData.posts.map((post, idx) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="tt-card group flex flex-col h-full bg-white border border-[#e2e8f0] overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-200">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#193B9D]/90 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider border border-white/20">
                  {post.category}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs text-[#F4A300] font-bold">
                    <Clock className="w-3.5 h-3.5 text-[#193B9D]" />
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#0B1736] group-hover:text-[#193B9D] transition-colors leading-snug">
                    {post.title}
                  </h3>
                </div>

                <div className="pt-4 border-t border-[#e2e8f0] flex items-center justify-between">
                  <span className="text-xs font-bold text-[#193B9D] uppercase tracking-wider">
                    Read Article
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#F4A300] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
