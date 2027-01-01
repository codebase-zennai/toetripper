"use client";

import { motion } from "framer-motion";

export default function ContactHero() {
  return (
    <section className="section bg-white pt-28 pb-8">
      <div className="padding-9rem">
        <div className="space-page-top"></div>
        <div className="title-block">

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            CONTACT
          </motion.h1>

          <motion.h5
            className="text-base sm:text-xl text-[#111111]/80 max-w-xl text-center leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            We&apos;re always ready for a coffee and a chat.
          </motion.h5>
        </div>
        <div className="space-4rem"></div>
      </div>
    </section>
  );
}
