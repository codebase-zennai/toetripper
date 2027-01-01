"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { processSectionData } from "@/lib/data/home";

export default function HowItWorks() {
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
              <span className="tt-badge">{processSectionData.badge}</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="tt-h2 text-[#0B1736]"
            >
              {processSectionData.heading}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="tt-body text-[#5a6474]"
            >
              {processSectionData.subheading}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link
              href={processSectionData.ctaHref}
              className="tt-btn tt-btn-primary group"
            >
              <span>{processSectionData.ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4 text-[#F4A300] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSectionData.steps.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="tt-card p-6 bg-white border border-[#e2e8f0] flex flex-col justify-between space-y-6 relative hover:shadow-lg transition-shadow hover:border-[#193B9D]/40"
            >
              <div className="space-y-4">
                <span className="font-display font-bold text-3xl text-[#F4A300]">
                  {step.step}
                </span>
                <h3 className="font-display font-bold text-xl text-[#0B1736]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#5a6474] leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {idx < processSectionData.steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#193B9D] text-[#F4A300] items-center justify-center text-xs font-bold z-10 shadow-sm">
                  →
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
