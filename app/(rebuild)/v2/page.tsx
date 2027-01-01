import type { Metadata } from "next";
import Hero from "@/components/rebuild/sections/Hero";
import About from "@/components/rebuild/sections/About";
import TrustBar from "@/components/rebuild/sections/TrustBar";
import HikesGrid from "@/components/rebuild/sections/HikesGrid";
import Testimonials from "@/components/rebuild/sections/Testimonials";
import JournalPreview from "@/components/rebuild/sections/JournalPreview";
import Faq from "@/components/rebuild/sections/Faq";
import CtaBanner from "@/components/rebuild/sections/CtaBanner";
import { faqs, faqSection, ctaBanner } from "@/lib/data/home";

export const metadata: Metadata = {
  title: "Trova — Guided Hiking Trips & Outdoor Adventure Travel",
  description:
    "Guided expeditions to wild peaks, hidden coastlines, and forests few ever reach. Small groups, expert local guides, and routes most people never find.",
};

export default function HomeV2() {
  return (
    <>
      <Hero />
      <About />
      <TrustBar />
      <HikesGrid />
      <Testimonials />
      <JournalPreview />
      <Faq heading={faqSection.heading} subheading={faqSection.subheading} items={faqs} />
      <CtaBanner {...ctaBanner} />
    </>
  );
}
