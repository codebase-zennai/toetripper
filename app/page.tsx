import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import Hero from "@/components/rebuild/sections/Hero";
import TrustStats from "@/components/rebuild/sections/TrustStats";
import AboutSection from "@/components/rebuild/sections/AboutSection";
// import FeaturedHikes from "@/components/rebuild/sections/FeaturedHikes";
import TrendingDestinationsScroller from "@/components/rebuild/sections/TrendingDestinationsScroller";
import FeaturesIncluded from "@/components/rebuild/sections/FeaturesIncluded";
import JourneyShowcase from "@/components/rebuild/sections/JourneyShowcase";
import OurGuides from "@/components/rebuild/sections/OurGuides";
import HowItWorks from "@/components/rebuild/sections/HowItWorks";
import TestimonialsSection from "@/components/rebuild/sections/TestimonialsSection";
import JournalPreviewSection from "@/components/rebuild/sections/JournalPreviewSection";
import FaqSection from "@/components/rebuild/sections/FaqSection";
import CtaBannerSection from "@/components/rebuild/sections/CtaBannerSection";

export default function HomePage() {
  return (
    <div className="tt-root min-h-screen bg-[#f7f9f4] text-[#282828] antialiased">
      <Header />
      <main>
        <Hero />
        <TrustStats />
        <AboutSection />
        {/* Packages section commented out as requested */}
        {/* <FeaturedHikes /> */}
        {/* Trending Destinations Scroller from toetripper-dev */}
        <TrendingDestinationsScroller />
        <FeaturesIncluded />
        {/* <JourneyShowcase /> */}
        {/* <OurGuides /> */}
        {/* <HowItWorks /> */}
        {/* <TestimonialsSection /> */}
        {/* <JournalPreviewSection /> */}
        <FaqSection />
        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
