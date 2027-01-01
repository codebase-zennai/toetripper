import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import JourneyShowcase from "@/components/rebuild/sections/JourneyShowcase";
import CtaBannerSection from "@/components/rebuild/sections/CtaBannerSection";
import GalleryHero from "@/components/rebuild/sections/GalleryHero";

export const metadata = {
  title: "Media & Event Gallery",
  description:
    "Browse high-resolution photo highlights from real Toe Tripper corporate offsites, MICE summits, and executive team retreats.",
};

export default function GalleryPage() {
  return (
    <div className="tt-root min-h-screen bg-white text-[#1c1c1a] antialiased">
      <Header />
      <main>
        {/* Stories Hero from toetripper-dev */}
        <GalleryHero />

        {/* Gallery Showcase */}
        <div id="gallery-section">
          <JourneyShowcase />
        </div>

        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
