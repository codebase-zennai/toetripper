"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Compass,
  Palmtree,
  Heart,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  Send,
  Camera,
  MapPin,
  MessageCircle,
} from "lucide-react";
import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import TrustStats from "@/components/rebuild/sections/TrustStats";
import TestimonialsSection from "@/components/rebuild/sections/TestimonialsSection";
import CtaBannerSection from "@/components/rebuild/sections/CtaBannerSection";
import ExperientialHero from "@/components/rebuild/sections/ExperientialHero";

const holidayThemes = [
  {
    icon: Compass,
    title: "Curated Cultural Escapes",
    desc: "Private art tours, historic palace accommodations, and local culinary encounters guided by domain historians.",
    image: "/images/holiday_ops.jpg",
  },
  {
    icon: Palmtree,
    title: "Luxury Island & Coastal Getaways",
    desc: "Overwater villas in Maldives, private catamaran charters in Mauritius, and secluded beachfront retreats.",
    image: "/images/mauritius_dest.png",
  },
  {
    icon: Heart,
    title: "Wellness & Rejuvenation Retreats",
    desc: "Himalayan Ayurveda sanctuaries, mindful yoga pavilions, and restorative wellness journeys designed to reset the senses.",
    image: "/images/theme_4_wellness.png",
  },
  {
    icon: Camera,
    title: "Wildlife & Photographic Safaris",
    desc: "Expert-led African safaris, private game lodges in Kenya & South Africa, and pristine wilderness exploration.",
    image: "/images/wildlife_safari_kenya.jpg",
  },
  {
    icon: Sparkles,
    title: "Spiritual & Religious Tours",
    desc: "Sacred pilgrimage circuits, Varanasi Ganga Aarti, Char Dham & Jyotirlinga yatras, Bodh Gaya, and heritage temple journeys with VIP darshan assistance.",
    image: "/images/theme_spiritual_tours.jpg",
  },
];

export default function ExperientialHolidaysServicePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    travellers: "",
    budget: "",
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
          form_type: "Experiential Holiday Inquiry",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          destination: formData.destination,
          travellers: formData.travellers,
          budget: formData.budget,
          message: formData.message,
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
        <ExperientialHero />


        {/* Holiday Themes */}
        <section className="tt-section bg-white border-b border-[#e2e8f0]">
          <div className="tt-container space-y-12">
            <div className="max-w-3xl space-y-4">
              <span className="tt-badge bg-[#193B9D]/10 text-[#193B9D] border-[#193B9D]/20">
                Travel Styles
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#0B1736] tracking-tight">
                Journeys Crafted for Every Taste
              </h2>
              <p className="text-base sm:text-lg text-[#5a6474]">
                Whether you seek private tranquility or thrilling expeditions, we create moments that remain unforgettable.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {holidayThemes.map((theme) => {
                const Icon = theme.icon;
                const contactHref = `/contact?theme=${encodeURIComponent(theme.title)}`;
                const waHref = `https://wa.me/919886689001?text=${encodeURIComponent(
                  `Hi Toe Tripper, I would like to enquire about ${theme.title}.`
                )}`;
                return (
                  <div
                    key={theme.title}
                    className="tt-card bg-[#f8f9fa] border border-[#e2e8f0] overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-[#193B9D]/40 transition-all group"
                  >
                    <Link href={contactHref} className="block flex-1">
                      <div className="relative h-52 w-full">
                        <Image
                          src={theme.image}
                          alt={theme.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 w-10 h-10 rounded-full bg-[#193B9D] text-[#F4A300] flex items-center justify-center shadow-md">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="p-6 pb-4 space-y-2">
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0B1736] group-hover:text-[#193B9D] transition-colors">
                          {theme.title}
                        </h3>
                        <p className="text-sm text-[#5a6474] leading-relaxed">
                          {theme.desc}
                        </p>
                      </div>
                    </Link>

                    <div className="px-6 pb-6 pt-3 border-t border-[#e2e8f0]/80 flex items-center gap-2.5">
                      <Link
                        href={contactHref}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#193B9D] hover:bg-[#0B1736] text-white text-xs font-bold transition-colors"
                      >
                        <span>Enquire Now</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#F4A300]" />
                      </Link>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366] text-[#128C7E] hover:text-white text-xs font-bold border border-[#25D366]/30 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Enquiry Form */}
        <section id="holiday-form" className="tt-section bg-[#f8f9fa] border-b border-[#e2e8f0]">
          <div className="tt-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="tt-badge bg-[#193B9D]/10 text-[#193B9D] border-[#193B9D]/20">
                Custom Planning
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B1736] tracking-tight">
                Plan Your Next Escape
              </h2>
              <p className="text-base text-[#5a6474] leading-relaxed">
                Connect with our leisure travel designers to plan a seamless journey tailored to your rhythm and preferences.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1736]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Handpicked luxury boutique villas and 5-star resorts</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1736]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Private airport meet &amp; greet + transfers</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1736]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Exclusive local culinary &amp; adventure guides</span>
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
                    Holiday Inquiry Received
                  </h3>
                  <p className="text-sm text-[#5a6474] max-w-md mx-auto">
                    A senior holiday designer will connect with you to discuss dates, villas, and personal preferences.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="p-8 sm:p-10 rounded-3xl bg-white border border-[#e2e8f0] shadow-xl space-y-5"
                >
                  <h3 className="font-display font-bold text-2xl text-[#0B1736]">
                    Tell Us Where You Want to Go
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase text-[#0B1736]">Full Name *</label>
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
                      <label className="text-xs font-semibold uppercase text-[#0B1736]">Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] text-sm focus:border-[#193B9D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase text-[#0B1736]">Phone *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98866 89001"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] text-sm focus:border-[#193B9D] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase text-[#0B1736]">Destination Wishlist</label>
                      <input
                        type="text"
                        placeholder="e.g. Switzerland, Bali, Kenya"
                        value={formData.destination}
                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] text-sm focus:border-[#193B9D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase text-[#0B1736]">Travel Vibe / Notes</label>
                    <textarea
                      rows={3}
                      placeholder="Number of travelers, preferred dates, villa preferences, or special celebrations..."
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
                    <span>{loading ? "Submitting..." : "Request Holiday Itinerary"}</span>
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
