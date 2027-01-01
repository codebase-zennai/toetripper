"use client";

import { motion } from "framer-motion";

export default function GalleryHero() {
  return (
    <section className="section bg-white pt-28 pb-10">
      <div className="padding-9rem">
        <div className="space-page-top"></div>
        <div className="title-block">

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            PHOTO BOOTH
          </motion.h1>

          <motion.h5
            className="text-base sm:text-xl text-[#111111]/80 max-w-xl text-center leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            Explore the world through the eyes of our travelers. A visual journey of destinations, adventures, and unforgettable moments.
          </motion.h5>

          <div className="space-0-5rem"></div>

          <motion.a
            href="#gallery-section"
            className="button-with-circle-icon"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <p className="button-text">Explore Photo Booth</p>
            <div className="button-arrow-wrapper">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
                className="arrow"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </div>
          </motion.a>
        </div>

        <div className="space-4rem"></div>
      </div>
    </section>
  );
}
