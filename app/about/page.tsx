"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Gem,
  TicketsPlane,
  FileCheck,
  HeartHandshake,
  Target,
  BadgeDollarSign,
  Users2,
  Gauge,
  ArrowUpRight,
  Instagram,
  Linkedin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import TrustStats from "@/components/rebuild/sections/TrustStats";
import TestimonialsSection from "@/components/rebuild/sections/TestimonialsSection";
import CtaBannerSection from "@/components/rebuild/sections/CtaBannerSection";

import AboutHero from "@/components/rebuild/sections/AboutHero";

const approachItems = [
  {
    icon: Target,
    title: "Purpose",
    description: "Clarifying the commercial or personal intent behind every journey before proposing a route.",
    color: "bg-[#193B9D] text-[#F4A300]",
  },
  {
    icon: BadgeDollarSign,
    title: "Budget",
    description: "Balancing strict enterprise cost controls with comfort, high-yield value, and zero hidden margins.",
    color: "bg-[#0B1736] text-white",
  },
  {
    icon: Users2,
    title: "People",
    description: "Ensuring all guests remain aligned, informed, and cared for.",
    color: "bg-[#F4A300] text-[#0B1736]",
  },
  {
    icon: Gauge,
    title: "Pace",
    description: "Designing the rhythm of the itinerary so guests return energized rather than exhausted by frantic schedules.",
    color: "bg-[#142e7d] text-white",
  },
];

export default function AboutPage() {
  return (
    <div className="tt-root min-h-screen bg-white text-[#1c1c1a] antialiased">
      <Header />
      <main>
        {/* About Hero from toetripper-dev */}
        <AboutHero />


        {/* Founders' Note & Leadership Section */}
        <section id="founders-note" className="tt-section bg-white border-b border-[#e2e8f0]">
          <div className="tt-container space-y-16 lg:space-y-24">
            
            {/* Section Heading */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="tt-badge bg-[#193B9D]/10 text-[#193B9D] border-[#193B9D]/20">
                Leadership &amp; Vision
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#0B1736] tracking-tight">
                Meet the Founders
              </h2>
              <p className="text-base sm:text-lg text-[#5a6474]">
                The visionary minds and operational anchors driving thoughtful, reliable, and exceptional journeys.
              </p>
            </div>

            {/* Founder: Nikita Rajpuut */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Founder Photo */}
              <div className="lg:col-span-5 relative flex justify-center">
                <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden border border-[#e2e8f0] shadow-2xl bg-[#0B1736]">
                  <Image
                    src="/Profile.png"
                    alt="Nikita Rajpuut - Founder of Toe Tripper"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1736]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <div className="text-xl font-bold font-display">Nikita Rajpuut</div>
                    <div className="text-xs text-[#F4A300] font-semibold tracking-wide uppercase">
                      Founder &amp; Managing Partner
                    </div>
                  </div>
                </div>
              </div>

              {/* Founder Note Text */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#193B9D]/10 text-[#193B9D] text-xs font-bold uppercase tracking-wider">
                  Founder&apos;s Note
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B1736] tracking-tight">
                  Bringing Clarity, Purpose &amp; Meaning to Travel
                </h3>

                <div className="space-y-4 text-base sm:text-lg text-[#5a6474] leading-relaxed">
                  <p>
                    Toe Tripper was founded on a simple belief: travel should feel seamless, thoughtfully planned, and meaningful — never fragmented or transactional.
                  </p>
                  <p>
                    In over 16 years of hands-on corporate travel and MICE experience, I have seen how disconnected services and rushed decisions can take away the joy from the experience. Travel, done right, should do the opposite — it should create confidence, connection, and memories that last.
                  </p>
                  <p>
                    That is why we built Toe Tripper: to bring every element of a journey together with clarity, care, and accountability. Whether it&apos;s a corporate meeting or incentive program, or a family holiday, our team handles the details so you can focus on the purpose of the journey.
                  </p>
                  <p>
                    For us, success is not measured by the number of bookings we make, but by{" "}
                    <span className="font-semibold text-[#0B1736] bg-[#F4A300]/25 px-1.5 py-0.5 rounded">
                      the trust we build and the peace of mind we deliver.
                    </span>{" "}
                    We aim to be the partner you can depend on — before, during, and after every journey.
                  </p>
                </div>

                <div className="pt-2 border-t border-[#e2e8f0] flex items-center justify-between">
                  <div>
                    <div className="font-bold text-[#0B1736] text-lg font-display">
                      Nikita Rajpuut
                    </div>
                    <div className="text-sm text-[#5a6474]">
                      Founder &amp; Managing Partner
                    </div>
                  </div>

                  {/* Social Handles */}
                  <div className="flex items-center gap-3">
                    <a
                      href="https://www.linkedin.com/in/nikitarajpuut/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#eef2f8] text-[#193B9D] flex items-center justify-center hover:bg-[#193B9D] hover:text-white transition-colors"
                      aria-label="Nikita Rajpuut LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href="https://www.instagram.com/toetripper_travel_events/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#eef2f8] text-[#193B9D] flex items-center justify-center hover:bg-[#F4A300] hover:text-[#0B1736] transition-colors"
                      aria-label="Toe Tripper Instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Co-Founder: Mr. K. Jaikishan */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-12 border-t border-[#e2e8f0]">
              {/* Co-Founder Note Text */}
              <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4A300]/15 text-[#0B1736] text-xs font-bold uppercase tracking-wider">
                  Co-Founder&apos;s Perspective
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B1736] tracking-tight">
                  Creating Journeys Through People &amp; Purpose
                </h3>

                <div className="space-y-4 text-base sm:text-lg text-[#5a6474] leading-relaxed">
                  <p>
                    Every successful journey is, at its heart, about people — the relationships we build, the trust we earn, and a genuine understanding of people&apos;s needs. Travel is more than flights, hotels, and itineraries; it is the connections formed, the experiences shared, and the moments travellers carry with them long after they return.
                  </p>
                  <p>
                    With more than 35 years in the travel industry, I have learned that great travel management goes beyond planning and execution. It takes industry knowledge, strong partnerships, attention to detail, and a genuine commitment to looking after every traveller.
                  </p>
                  <p>
                    At Toe Tripper, my focus is on building dependable networks, strengthening partnerships, and ensuring every experience is delivered with precision and personal care — because while technology can make travel easier,{" "}
                    <span className="font-semibold text-[#0B1736] bg-[#F4A300]/25 px-1.5 py-0.5 rounded">
                      people need people.
                    </span>{" "}
                    It is human connection, commitment, and being there when it matters that truly make the difference.
                  </p>
                  <p>
                    Every journey is a chance to earn trust — and to be the people our travellers can always count on.
                  </p>
                </div>

                <div className="pt-2 border-t border-[#e2e8f0] flex items-center justify-between">
                  <div>
                    <div className="font-bold text-[#0B1736] text-lg font-display">
                      Mr. K. Jaikishan
                    </div>
                    <div className="text-sm text-[#5a6474]">
                      Co-Founder
                    </div>
                  </div>

                  {/* Social Handles */}
                  <div className="flex items-center gap-3">
                    <a
                      href="https://www.instagram.com/toetripper_travel_events/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#eef2f8] text-[#193B9D] flex items-center justify-center hover:bg-[#F4A300] hover:text-[#0B1736] transition-colors"
                      aria-label="Toe Tripper Instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Co-Founder Photo */}
              <div className="lg:col-span-5 relative flex justify-center order-1 lg:order-2">
                <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden border border-[#e2e8f0] shadow-2xl bg-[#0B1736]">
                  <Image
                    src="/team/jai.jpg"
                    alt="Mr. K. Jaikishan - Co-Founder of Toe Tripper"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1736]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <div className="text-xl font-bold font-display">Mr. K. Jaikishan</div>
                    <div className="text-xs text-[#F4A300] font-semibold tracking-wide uppercase">
                      Co-Founder
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* "What Makes Us Different" / Positioning Bento */}
        <section className="tt-section bg-[#0B1736] text-white">
          <div className="tt-container space-y-12">
            <div className="max-w-3xl space-y-4">
              <span className="tt-badge bg-white/10 text-[#F4A300] border-white/20">
                Our Market Positioning
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
                What Makes Us Different
              </h2>
              <p className="text-base sm:text-lg text-[#a0aec0]">
                We intentionally diverge from mass-market aggregators to prioritize outcome predictability and uncompromised execution.
              </p>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Card 1: We do not chase volume */}
              <div className="md:col-span-6 p-8 rounded-3xl bg-[#121c38] border border-white/10 flex flex-col justify-between space-y-6 hover:border-[#F4A300]/50 transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-[#193B9D] text-[#F4A300] flex items-center justify-center shadow-lg">
                  <Gem className="w-7 h-7" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                    We do not chase volume.
                  </h3>
                  <p className="text-[#a0aec0] text-sm sm:text-base leading-relaxed">
                    By capping client cohorts per relationship manager, we ensure senior travel architects oversee every itinerary, flight connection, and venue walkthrough personally.
                  </p>
                </div>
              </div>

              {/* Card 2: We don't compete on discounts */}
              <div className="md:col-span-6 p-8 rounded-3xl bg-[#121c38] border border-white/10 flex flex-col justify-between space-y-6 hover:border-[#F4A300]/50 transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-[#F4A300] text-[#0B1736] flex items-center justify-center shadow-lg">
                  <TicketsPlane className="w-7 h-7" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                    We don&apos;t compete on discounts.
                  </h3>
                  <p className="text-[#a0aec0] text-sm sm:text-base leading-relaxed">
                    Rock-bottom quotes often mask hidden fees, rigid cancellation penalties, and stranded travelers. We optimize for transparent corporate value and unshakeable vendor reliability.
                  </p>
                </div>
              </div>

              {/* Card 3: We design for clarity & accountability */}
              <div className="md:col-span-7 p-8 rounded-3xl bg-[#121c38] border border-white/10 flex flex-col justify-between space-y-6 hover:border-[#F4A300]/50 transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-[#193B9D] text-white flex items-center justify-center shadow-lg">
                  <FileCheck className="w-7 h-7" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                    We design for clarity and accountability.
                  </h3>
                  <p className="text-[#a0aec0] text-sm sm:text-base leading-relaxed">
                    Detailed contingency protocols, proactive flight tracking, defined SLA response windows, and single-point-of-contact accountability for your executive administrators.
                  </p>
                </div>
              </div>

              {/* Card 4: Long-term partnership value */}
              <div className="md:col-span-5 p-8 rounded-3xl bg-gradient-to-br from-[#F4A300] to-[#e09000] text-[#0B1736] flex flex-col justify-between space-y-6 shadow-xl">
                <div className="w-14 h-14 rounded-2xl bg-[#0B1736] text-[#F4A300] flex items-center justify-center shadow-md">
                  <HeartHandshake className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B1736]">
                    Long-Term Partnership Value.
                  </h3>
                  <p className="text-[#0B1736]/80 text-sm font-medium leading-relaxed">
                    A trusted partner to 25+ fast-growing enterprises and executive leaders for their recurring leadership retreats, annual conventions, and CXO travel.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Our Approach (Purpose, Budget, People, Pace) */}
        <section className="tt-section bg-white border-b border-[#e2e8f0]">
          <div className="tt-container space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="tt-badge bg-[#193B9D]/10 text-[#193B9D] border-[#193B9D]/20">
                Execution Blueprint
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#0B1736] tracking-tight">
                Our 4-Pillar Approach
              </h2>
              <p className="text-base sm:text-lg text-[#5a6474]">
                We operate consultatively, structuring every itinerary around these four foundational pillars.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {approachItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="tt-card p-6 bg-[#f8f9fa] border border-[#e2e8f0] flex flex-col justify-between space-y-6 hover:shadow-lg transition-all"
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold shadow-xs">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-xl text-[#0B1736]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#5a6474] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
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
