"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Building2,
  Trophy,
  PartyPopper,
  Presentation,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  Send,
  Users2,
  MapPin,
  CalendarDays,
} from "lucide-react";
import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import TrustStats from "@/components/rebuild/sections/TrustStats";
import TestimonialsSection from "@/components/rebuild/sections/TestimonialsSection";
import CtaBannerSection from "@/components/rebuild/sections/CtaBannerSection";
import MiceHero from "@/components/rebuild/sections/MiceHero";

const miceOfferings = [
  {
    icon: Presentation,
    title: "Meetings & Global Conferences",
    desc: "Seamless assembly of board meetings, annual general meetings, and cross-continental summits up to 1,500+ delegates with complete AV staging.",
    badge: "50 - 1500+ Delegates",
    statLabel: "AV & Staging Production",
  },
  {
    icon: Trophy,
    title: "Incentive Travel & Team Offsites",
    desc: "Aspirational reward journeys designed to motivate high-performing sales teams, dealers, and channel partners across exotic destinations.",
    badge: "High-Impact Rewards",
    statLabel: "Sales & Dealer Offsites",
  },
  {
    icon: PartyPopper,
    title: "Gala Dinners & Themed Celebrations",
    desc: "Breathtaking awards nights, celebrity artist management, themed decor, curated international banquets, and immersive lighting productions.",
    badge: "Turnkey Production",
    statLabel: "Themed Decor & Artists",
  },
  {
    icon: Building2,
    title: "Exhibitions & Product Launches",
    desc: "End-to-end launch choreography, brand experience architecture, custom booth fabrication, and press delegation coordination.",
    badge: "Brand Architecture",
    statLabel: "Fabrication & Launches",
  },
  {
    icon: Users2,
    title: "CXO Retreats & VIP White-Glove Desk",
    desc: "Discreet high-level leadership retreats, private villa buyouts, tarmac VIP airport protocol, and confidential executive travel logistics.",
    badge: "Discreet & Bespoke",
    statLabel: "Executive & Board Offsites",
  },
  {
    icon: Sparkles,
    title: "Team Building & Experiential Workshops",
    desc: "Professional team bonding facilitators, high-altitude challenges, desert survival exercises, and leadership masterclasses.",
    badge: "Outcome-Driven",
    statLabel: "Facilitated Bonding",
  },
];

export default function MiceIncentiveServicePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    destination: "",
    delegates: "",
    timing: "",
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
          form_type: "MICE Event Proposal",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          destination: formData.destination,
          travellers: formData.delegates,
          travelTiming: formData.timing,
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
        <MiceHero />


        {/* Offerings Section */}
        <section className="tt-section bg-gradient-to-b from-[#f8fafd] via-white to-[#f8fafd] border-b border-[#e2e8f0] relative overflow-hidden">
          <div className="tt-container space-y-10">
            {/* Section Header */}
            <div className="max-w-3xl space-y-4">
              <span className="tt-badge bg-[#193B9D]/10 text-[#193B9D] border-[#193B9D]/20">
                Core Capabilities
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#0B1736] tracking-tight">
                MICE Solutions Tailored to Your Scale
              </h2>
              <p className="text-base sm:text-lg text-[#5a6474] leading-relaxed">
                Our dedicated event architects coordinate logistics, audiovisual tech, venue selection, and hospitality desks under one synchronized roof. From 50-person leadership offsites to 1,500+ delegate international summits, we deliver single-point execution excellence.
              </p>
            </div>

            {/* Split Section: 6 Boxes on Left (3 rows x 2 cols) & Image on Right (matching height) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Left Column: 6 Feature Boxes (7 cols - 3 rows x 2 columns) */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {miceOfferings.map((item, idx) => {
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
                    src="/images/corporate_mice_summit_portrait.jpg"
                    alt="Corporate MICE summit with keynote speaker on stage presenting to plenary auditorium audience"
                    fill
                    unoptimized
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1736]/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-semibold backdrop-blur-md bg-[#0B1736]/80 px-4 py-2.5 rounded-xl border border-white/20 flex items-center justify-between">
                    <span>MICE &amp; Offsite Production</span>
                    <span className="text-[#F4A300] font-bold">50 - 1500+ Delegates</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Proposal Request Form */}
        <section id="mice-form" className="tt-section bg-[#f8f9fa] border-b border-[#e2e8f0]">
          <div className="tt-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="tt-badge bg-[#193B9D]/10 text-[#193B9D] border-[#193B9D]/20">
                Plan An Experience
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B1736] tracking-tight">
                Request a Custom MICE Proposal
              </h2>
              <p className="text-base text-[#5a6474] leading-relaxed">
                Tell us your target dates, attendee count, and desired vibe. We will prepare an end-to-end concept with venue options, flights, and budget estimations.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1736]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>On-ground event directors travelling with your group</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1736]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Curated team-building facilitators &amp; keynote coaches</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1736]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Comprehensive risk assessments &amp; medical standby</span>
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
                    MICE Proposal Request Submitted
                  </h3>
                  <p className="text-sm text-[#5a6474] max-w-md mx-auto">
                    Our lead MICE strategist will review your event brief and reach out within 2 hours to discuss venue availability and initial concepts.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="p-8 sm:p-10 rounded-3xl bg-white border border-[#e2e8f0] shadow-xl space-y-5"
                >
                  <h3 className="font-display font-bold text-2xl text-[#0B1736]">
                    Event Brief &amp; Enquiry
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase text-[#0B1736]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Priya Sharma"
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
                        placeholder="priya@enterprise.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] text-sm focus:border-[#193B9D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase text-[#0B1736]">
                        Company / Organization *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Tech Global Corp"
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

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase text-[#0B1736]">
                        Destination Ideas
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Goa, Dubai, Bali"
                        value={formData.destination}
                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] text-sm focus:border-[#193B9D] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase text-[#0B1736]">
                        Attendees
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 120 delegates"
                        value={formData.delegates}
                        onChange={(e) => setFormData({ ...formData, delegates: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] text-sm focus:border-[#193B9D] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase text-[#0B1736]">
                        Preferred Month
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Nov 2026"
                        value={formData.timing}
                        onChange={(e) => setFormData({ ...formData, timing: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] text-sm focus:border-[#193B9D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase text-[#0B1736]">
                      Event Vision / Specific Requirements
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share details on event goals, gala dinner themes, AV staging needs..."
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
                    <span>{loading ? "Submitting Request..." : "Request Custom MICE Proposal"}</span>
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
