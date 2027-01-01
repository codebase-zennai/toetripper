"use client";

import { motion } from "framer-motion";
import { aboutData } from "@/lib/data/home";
import HeroButton from "@/components/rebuild/ui/HeroButton";

export default function AboutSection() {
  return (
    <section className="tt-section bg-white">
      <div className="tt-container">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="tt-badge">{aboutData.badge}</span>
          </motion.div>

          {/* Heading Statement */}
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="tt-h2 text-balance leading-tight text-[#0B1736]"
          >
            {aboutData.heading}
          </motion.h2>

          {/* Secondary Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="tt-body text-lg text-[#5a6474] max-w-3xl leading-relaxed pt-10"
          >
            {aboutData.subheading}
          </motion.p>

          {/* CTA Link */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="pt-10"
          >
            <HeroButton text={aboutData.ctaLabel} url={aboutData.ctaHref} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
