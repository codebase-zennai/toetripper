"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Plane,
  Hotel,
  ShieldCheck,
  Car,
  Clock3,
  Route,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  Send,
  Building2,
  FileSpreadsheet,
  Headphones,
} from "lucide-react";
import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import TrustStats from "@/components/rebuild/sections/TrustStats";
import TestimonialsSection from "@/components/rebuild/sections/TestimonialsSection";
import CtaBannerSection from "@/components/rebuild/sections/CtaBannerSection";
import CorporateHero from "@/components/rebuild/sections/CorporateHero";

const corporatePillars = [
  {
    icon: Plane,
    title: "Flights (Domestic & Global)",
    desc: "Direct corporate GDS integration, priority seating, flexible cancellation terms, and group block booking for company personnel.",
    badge: "Corporate GDS",
    statLabel: "Domestic & Global",
  },
  {
    icon: Hotel,
    title: "Corporate Hotel Portfolios",
    desc: "Curated 4-star and 5-star properties with pre-negotiated corporate slabs, complimentary breakfast, and flexible late check-outs.",
    badge: "Pre-Negotiated",
    statLabel: "4 & 5-Star Portfolios",
  },
  {
    icon: ShieldCheck,
    title: "Visa & Insurance Coordination",
    desc: "End-to-end documentation filing, biometric appointments, business visas, and comprehensive corporate travel insurance.",
    badge: "Full Compliance",
    statLabel: "Biometrics & Filing",
  },
  {
    icon: Car,
    title: "Ground Logistics & Transfers",
    desc: "Chauffeured executive sedans, luxury coaches, and airport tarmac coordination ensuring punctuality for board meetings.",
    badge: "Punctual Fleet",
    statLabel: "Airport Tarmac & VIP",
  },
  {
    icon: Clock3,
    title: "Priority & CXO White-Glove Desk",
    desc: "Rapid response window for C-suite travel, emergency reroutes, and after-hours flight modifications.",
    badge: "Rapid Response",
    statLabel: "White-Glove VIP Care",
  },
  {
    icon: Route,
    title: "Multi-City & Complex Itineraries",
    desc: "Intelligent multi-leg route structuring that reduces layover times and cuts enterprise travel fatigue.",
    badge: "Optimized Routes",
    statLabel: "Low Layover Logistics",
  },
];

export default function CorporateTravelsServicePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    monthlySpend: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_type: "Corporate Travel RFP",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          budget: formData.monthlySpend,
          message: `Company: ${formData.company} | Requirements: ${formData.message}`,
        }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tt-root min-h-screen bg-white text-[#1c1c1a] antialiased">
      <Header />
      <main>
        {/* Service Hero from toetripper-dev */}
        <CorporateHero />


        {/* Corporate Pillars Grid */}
        <section className="tt-section bg-gradient-to-b from-[#f8fafd] via-white to-[#f8fafd] border-b border-[#e2e8f0] relative overflow-hidden">
          <div className="tt-container space-y-10">
            {/* Section Header */}
            <div className="max-w-3xl space-y-4">
              <span className="tt-badge bg-[#193B9D]/10 text-[#193B9D] border-[#193B9D]/20">
                Full-Spectrum Services
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#0B1736] tracking-tight">
                Complete Corporate Logistics
              </h2>
              <p className="text-base sm:text-lg text-[#5a6474] leading-relaxed">
                From routine sales executive visits to high-stakes board assemblies, we manage the entire travel lifecycle with policy compliance, corporate rate contracts, and itemized GST invoicing.
              </p>
            </div>

            {/* Split Section: 6 Boxes on Left (3 rows x 2 cols) & Image on Right (matching height) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Left Column: 6 Feature Boxes (7 cols - 3 rows x 2 columns) */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {corporatePillars.map((item, idx) => {
                  const Icon = item.icon;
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
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-[#f1f5f9] text-[#193B9D] text-xs font-bold tracking-wide group-hover:bg-[#193B9D] group-hover:text-white transition-colors duration-300">
                            {item.badge}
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

              {/* Right Column: Image matching same height as 6 boxes (5 cols) */}
              <div className="lg:col-span-5 flex flex-col h-full min-h-[420px]">
                <motion.div
                  initial={{ opacity: 0, x: 70 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full h-full min-h-[420px] rounded-3xl overflow-hidden shadow-lg border border-[#e2e8f0]"
                >
                  <Image
                    src="/images/corporate_travel_desk_portrait.jpg"
                    alt="Toe Tripper corporate travel desk consulting with enterprise team at airport terminal"
                    fill
                    unoptimized
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1736]/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-semibold backdrop-blur-md bg-[#0B1736]/80 px-4 py-2.5 rounded-xl border border-white/20 flex items-center justify-between">
                    <span>Corporate Travel Desk</span>
                    <span className="text-[#F4A300] font-bold">24/7 Human Concierge &amp; GST</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Corporate RFP Form Section */}
        <section id="rfp-form" className="tt-section bg-[#f8f9fa] border-b border-[#e2e8f0]">
          <div className="tt-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-5 space-y-6">
              <span className="tt-badge bg-[#193B9D]/10 text-[#193B9D] border-[#193B9D]/20">
                Partner with Toe Tripper
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B1736] tracking-tight">
                Consolidate Your Corporate Travel Desk
              </h2>
              <p className="text-base text-[#5a6474] leading-relaxed">
                Save an estimated 18–24% in corporate travel expenditure through our corporate negotiated rates, automated MIS reporting, and dedicated account managers.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1736]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Itemized GST billing &amp; monthly invoicing</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1736]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Real-time duty of care &amp; flight tracking</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1736]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Zero hidden markups with audit-ready statements</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="p-8 sm:p-10 rounded-3xl bg-white border border-emerald-200 text-center space-y-4 shadow-xl">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#0B1736]">
                    RFP Request Received
                  </h3>
                  <p className="text-sm text-[#5a6474] max-w-md mx-auto">
                    Thank you for reaching out. A Senior Corporate Travel Account Lead will contact you within 2 business hours with our enterprise deck and rate card.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="p-8 sm:p-10 rounded-3xl bg-white border border-[#e2e8f0] shadow-xl space-y-5"
                >
                  <h3 className="font-display font-bold text-2xl text-[#0B1736]">
                    Request a Corporate Account Proposal
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase text-[#0B1736]">
                        Contact Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] text-sm focus:border-[#193B9D] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase text-[#0B1736]">
                        Corporate Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] text-sm focus:border-[#193B9D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase text-[#0B1736]">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Acme Global Ltd"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] text-sm focus:border-[#193B9D] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase text-[#0B1736]">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98866 89001"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] text-sm focus:border-[#193B9D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase text-[#0B1736]">
                      Estimated Annual / Monthly Travel Spend
                    </label>
                    <select
                      value={formData.monthlySpend}
                      onChange={(e) => setFormData({ ...formData, monthlySpend: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] text-sm focus:border-[#193B9D] focus:outline-none bg-white"
                    >
                      <option value="">Select Spend Band</option>
                      <option value="₹10L - ₹50L / year">₹10 Lakh - ₹50 Lakh / year</option>
                      <option value="₹50L - ₹2 Cr / year">₹50 Lakh - ₹2 Crore / year</option>
                      <option value="₹2 Cr+ / year">₹2 Crore+ / year</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase text-[#0B1736]">
                      Specific Requirements or Current Pain Points
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your frequent sectors, booking policies, or current vendor challenges..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] text-sm focus:border-[#193B9D] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="tt-btn tt-btn-primary w-full justify-center text-center py-3.5 shadow-md"
                  >
                    <span>{loading ? "Submitting RFP..." : "Submit Corporate RFP"}</span>
                    <Send className="w-4 h-4 text-[#F4A300]" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </section>

        <TrustStats />
        <TestimonialsSection />
        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
