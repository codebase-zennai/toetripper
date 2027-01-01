import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import CtaBannerSection from "@/components/rebuild/sections/CtaBannerSection";
import DestinationsHero from "@/components/rebuild/sections/DestinationsHero";
import DestinationsGrid from "@/components/rebuild/sections/DestinationsGrid";

export const metadata = {
  title: "Global Travel Destinations & Corporate Hubs",
  description:
    "Explore Toe Tripper's curated destinations across India, Japan, Vietnam, New Zealand, Australia, Mauritius, South Korea, Canada, and Dubai.",
};

export default function DestinationsPage() {
  return (
    <div className="tt-root min-h-screen bg-white text-[#1c1c1a] antialiased">
      <Header />
      <main>
        {/* Destinations Hero from toetripper-dev */}
        <DestinationsHero />

        {/* Interactive Destinations Grid with Customize Itinerary Modal */}
        <DestinationsGrid />

        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
