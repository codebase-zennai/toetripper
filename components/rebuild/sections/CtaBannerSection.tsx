"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ctaBannerData } from "@/lib/data/home";

export default function CtaBannerSection() {
  return (
    <section className="tt-section bg-[#eef2f8]">
      <div className="tt-container">
        <div className="relative rounded-3xl overflow-hidden bg-[#0B1736] text-white p-8 sm:p-16 lg:p-20 shadow-2xl border border-[#193B9D]/30">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src={ctaBannerData.bgImage}
              alt="Corporate retreat landscape"
              fill
              className="object-cover object-center opacity-40"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1736] via-[#0B1736]/75 to-transparent" />
          </div>

          {/* Banner Content */}
          <div className="relative z-10 max-w-2xl space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight"
            >
              {ctaBannerData.heading}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-base sm:text-xl text-[#a0aec0] leading-relaxed"
            >
              {ctaBannerData.subheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="pt-2"
            >
              <Link
                href={ctaBannerData.ctaHref}
                className="tt-btn tt-btn-gold text-base py-4 px-8 shadow-lg group hover:scale-[1.02] transition-transform"
              >
                <span>{ctaBannerData.ctaLabel}</span>
                <ArrowUpRight className="w-5 h-5 text-[#0B1736] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
