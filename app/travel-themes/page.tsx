import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import CtaBannerSection from "@/components/rebuild/sections/CtaBannerSection";

export const metadata = {
  title: "Travel Themes & Styles",
  description:
    "Explore tailored travel themes including Spiritual & Religious Tours, Adventure, Culinary, Executive Wellness, Luxury Retreats, and Photographic Expeditions.",
};

const themes = [
  { name: "Adventure & Outdoors", image: "/images/theme_1_adventure.png", desc: "Hiking, mountain trekking, canoeing, and glacier walks." },
  { name: "Culinary & Gourmet", image: "/images/theme_3_food.png", desc: "Local food tasting, chef-curated galas, and wine estate tours." },
  { name: "Wellness & Rejuvenation", image: "/images/theme_4_wellness.png", desc: "Luxury spa resorts, oceanfront yoga, and mindfulness retreats." },
  { name: "Romantic & Honeymoon", image: "/images/theme_8_romantic.png", desc: "Private island villas, sunset cruises, and intimate dining." },
  { name: "Photography & Culture", image: "/images/theme_9_photo.png", desc: "UNESCO heritage sites, cultural tours, and scenic photography." },
  {
    name: "Spiritual & Religious Tours",
    image: "/images/theme_spiritual_tours.jpg",
    desc: "Sacred temple circuits across Varanasi, Rishikesh, Char Dham, Rameshwaram & Bodh Gaya with luxury stays and VIP darshan support.",
  },
];

import ThemesHero from "@/components/rebuild/sections/ThemesHero";

export default function TravelThemesPage() {
  return (
    <div className="tt-root min-h-screen bg-white text-[#1c1c1a] antialiased">
      <Header />
      <main>
        {/* Themes Hero from toetripper-dev */}
        <ThemesHero />

        <section id="themes-list" className="tt-section bg-white">
          <div className="tt-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {themes.map((theme) => {
                const contactHref = `/contact?theme=${encodeURIComponent(theme.name)}`;
                const waHref = `https://wa.me/919886689001?text=${encodeURIComponent(
                  `Hi Toe Tripper, I would like to plan a ${theme.name} tour.`
                )}`;
                return (
                  <div
                    key={theme.name}
                    className="tt-card group bg-[#f8f9fa] border border-[#e2e8f0] overflow-hidden hover:shadow-xl hover:border-[#193B9D]/40 transition-all duration-300 flex flex-col justify-between"
                  >
                    <Link href={contactHref} className="block flex-1">
                      <div className="relative aspect-[16/10] overflow-hidden bg-gray-200">
                        <Image
                          src={theme.image}
                          alt={theme.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                      <div className="p-6 pb-4 space-y-2">
                        <h3 className="font-display font-bold text-xl text-[#0B1736] group-hover:text-[#193B9D] transition-colors">
                          {theme.name}
                        </h3>
                        <p className="text-sm text-[#5a6474]">{theme.desc}</p>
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

        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
