"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ArrowUpRight,
  HelpCircle,
  MessageCircle,
  PhoneCall,
  Search,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { faqSectionData } from "@/lib/data/home";

export default function FaqSection() {
  // Only the first question open by default for a clean, scannable first impression
  const [openQuestions, setOpenQuestions] = useState<string[]>([
    faqSectionData.items[0]?.q || "",
  ]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    faqSectionData.items.forEach((item) => {
      if (item.category) set.add(item.category);
    });
    return ["All", ...Array.from(set)];
  }, []);

  // Filtered items based on category and search
  const filteredItems = useMemo(() => {
    return faqSectionData.items.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        !searchQuery.trim() ||
        item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.a.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const toggleItem = (q: string) => {
    setOpenQuestions((prev) =>
      prev.includes(q) ? prev.filter((itemQ) => itemQ !== q) : [...prev, q]
    );
  };

  const allOpen =
    filteredItems.length > 0 &&
    filteredItems.every((item) => openQuestions.includes(item.q));

  const toggleAll = () => {
    if (allOpen) {
      setOpenQuestions([]);
    } else {
      setOpenQuestions(filteredItems.map((item) => item.q));
    }
  };

  return (
    <section id="faq" className="tt-section bg-[#f8f9fa] border-t border-slate-200/70">
      <div className="tt-container py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Heading, Subheading & Concierge Support Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10378E]/10 border border-[#10378E]/20 text-[#10378E] text-xs font-bold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#F4A300]" />
                <span>{faqSectionData.badge}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0B1736] tracking-tight leading-[1.15]">
                Clear Answers for{" "}
                <span className="text-[#10378E]">Corporate & Custom Travel</span>
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {faqSectionData.subheading}
              </p>
            </motion.div>

            {/* Quick Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search question or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#10378E] focus:ring-1 focus:ring-[#10378E] shadow-xs transition"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Concierge Support Callout Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl bg-[#0B1736] text-white p-6 shadow-xl relative overflow-hidden border border-slate-800"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-emerald-300 tracking-wide">
                  Concierge Desk Active • 24/7 Support
                </span>
              </div>

              <h4 className="text-lg font-bold text-white mb-1.5">
                Have an unlisted requirement?
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                Our corporate travel architects can configure custom flight schedules, GST invoices, and executive venue bookings within a dedicated timeline.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
                <a
                  href="https://wa.me/message/TN5MBPRUZIHNC1?text=Hi%20ToeTripper%2C%20I%20have%20a%20question%20regarding%20corporate%20travel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Concierge</span>
                </a>

                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/15 transition-colors"
                >
                  <span>Request Proposal</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F4A300]" />
                </Link>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>Direct Hotline:</span>
                <a
                  href="tel:+919886689001"
                  className="font-semibold text-white hover:text-[#F4A300] transition-colors flex items-center gap-1.5"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#F4A300]" />
                  <span>+91 98866 89001</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Category Filters & Accordion List */}
          <div className="lg:col-span-7 space-y-5">
            {/* Category Pills & Expand/Collapse Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-1.5">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#10378E] text-white shadow-xs"
                          : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={toggleAll}
                className="text-xs font-semibold text-[#10378E] hover:text-[#0c2b70] hover:underline px-2.5 py-1 rounded bg-[#10378E]/5 transition-colors cursor-pointer"
              >
                {allOpen ? "Collapse All" : "Expand All"}
              </button>
            </div>

            {/* Accordion Items List */}
            {filteredItems.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500">
                <HelpCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="font-semibold text-sm">No matching questions found</p>
                <p className="text-xs mt-1">
                  Try adjusting your search query or view all categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-3 text-xs font-semibold text-[#10378E] hover:underline"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredItems.map((item, idx) => {
                  const isOpen = openQuestions.includes(item.q);
                  return (
                    <motion.div
                      key={item.q}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                        isOpen
                          ? "bg-white border-[#10378E]/40 shadow-sm ring-1 ring-[#10378E]/10"
                          : "bg-white border-slate-200/90 hover:border-slate-300 hover:shadow-xs"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(item.q)}
                        className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer focus:outline-none group"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                              isOpen
                                ? "bg-[#10378E] text-white"
                                : "bg-slate-100 text-slate-500 group-hover:bg-[#10378E]/10 group-hover:text-[#10378E]"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <div className="space-y-1">
                            {item.category && (
                              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#10378E]/75">
                                {item.category}
                              </span>
                            )}
                            <h3 className="text-base sm:text-[17px] font-semibold text-[#0B1736] group-hover:text-[#10378E] transition-colors leading-snug">
                              {item.q}
                            </h3>
                          </div>
                        </div>

                        <div
                          className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                            isOpen
                              ? "bg-[#10378E] text-white border-[#10378E] rotate-180"
                              : "bg-slate-50 text-slate-500 border-slate-200 group-hover:border-slate-300 group-hover:text-slate-800"
                          }`}
                        >
                          <ChevronDown className="w-4 h-4 transition-transform duration-200" />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 sm:px-6 pb-6 pt-1">
                              <div className="pt-3.5 border-t border-slate-100">
                                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                                  {item.a}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
