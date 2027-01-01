import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import JournalPreviewSection from "@/components/rebuild/sections/JournalPreviewSection";
import CtaBannerSection from "@/components/rebuild/sections/CtaBannerSection";

export const metadata = {
  title: "Corporate Travel Journal & MICE Insights",
  description:
    "Strategic corporate travel guides, MICE management trends, ROI optimization, and destination playbooks for modern enterprises.",
};

export default function JournalPage() {
  return (
    <div className="tt-root min-h-screen bg-[#f8f9fa] text-[#1c1c1a] antialiased pt-20">
      <Header />
      <main>
        <section className="bg-[#0B1736] text-white py-16">
          <div className="tt-container space-y-4 max-w-3xl">
            <span className="tt-badge bg-white/10 text-[#F4A300] border-white/20">
              Corporate Journal
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
              Stories, Tips & MICE Insights
            </h1>
            <p className="text-lg text-[#a0aec0]">
              Insights on corporate travel ROI, MICE conference management, and team offsite planning.
            </p>
          </div>
        </section>

        <JournalPreviewSection />
        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
