import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import CtaBannerSection from "@/components/rebuild/sections/CtaBannerSection";

const destinationsMap: Record<string, { name: string; region: string; image: string; blurb: string; highlights: string[] }> = {
  india: {
    name: "India",
    region: "India & Heritage",
    image: "/images/india_dest.jpg",
    blurb: "Royal palaces in Udaipur & Jaipur, spiritual circuits in Varanasi & Rishikesh, serene Kerala backwaters, and luxury executive offsites in Goa.",
    highlights: ["Royal Rajasthan Palace Buyouts & Heritage Galas", "Spiritual Pilgrimage Circuits with VIP Darshan", "Kerala Backwaters & Himalayan Wellness Retreats"],
  },
  japan: {
    name: "Japan",
    region: "East Asia",
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop&q=80",
    blurb: "Tokyo innovation centers, Shinkansen bullet train transit, Kyoto heritage sanctuaries, and private Ginza executive dinners.",
    highlights: ["Tokyo High-Tech Innovation Center Tours", "Shinkansen High-Speed Bullet Train Passes", "Private Traditional Kyoto Tea Ceremony & Dinner"],
  },
  vietnam: {
    name: "Vietnam",
    region: "Southeast Asia",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&auto=format&fit=crop&q=80",
    blurb: "Halong Bay luxury 5-star overnight cruises, Hanoi French colonial heritage, and beachfront offsite galas in Da Nang.",
    highlights: ["Luxury Halong Bay Overnight Cruise", "Hanoi Old Quarter Street Food & Culture Walk", "Da Nang Oceanfront Resort Gala & Networking"],
  },
  "new-zealand": {
    name: "New Zealand",
    region: "Asia Pacific",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop&q=80",
    blurb: "Queenstown alpine leadership retreats, Milford Sound helicopter flights, and Central Otago private vineyard banquets.",
    highlights: ["Milford Sound Scenic Helicopter Flight", "Queenstown Alpine Team Offsite & Jet Boating", "Central Otago Private Vineyard Wine & Dinner"],
  },
  australia: {
    name: "Australia",
    region: "Asia Pacific",
    image: "/images/australia_dest.png",
    blurb: "Sydney Opera House, Gold Coast beaches, Great Barrier Reef, and private wildlife sanctuaries for executive teams.",
    highlights: ["Sydney Harbour Private Yacht Cruise", "Gold Coast Beachfront Hotel Stay", "Great Barrier Reef Snorkel Expedition"],
  },
  mauritius: {
    name: "Mauritius",
    region: "Indian Ocean",
    image: "/images/mauritius_dest.png",
    blurb: "5-star beachfront resorts, catamaran island hopping, tropical team wellness workshops, and UNESCO heritage sites.",
    highlights: ["5-Star Beachfront Luxury Suites", "Private Catamaran Sunset Cruise", "Chamarel Seven Colored Earth Tour"],
  },
  "south-korea": {
    name: "South Korea",
    region: "East Asia",
    image: "/images/korea_dest.png",
    blurb: "Seoul tech innovation tours, UNESCO volcanic landscapes of Jeju Island, and ancient palace banquets.",
    highlights: ["Seoul Innovation & Tech Tour", "Jeju Island UNESCO Crater Expedition", "Traditional Hanok Cultural Banquet"],
  },
  canada: {
    name: "Canada",
    region: "North America",
    image: "/images/canada_dest.png",
    blurb: "Banff National Park alpine lodges, Athabasca glacier walks, and wilderness team building retreats.",
    highlights: ["Banff Alpine Luxury Lodge Stay", "Columbia Icefield Glacier Walk", "Lake Louise Team Canoeing"],
  },
  "dubai-uae": {
    name: "Dubai, UAE",
    region: "Middle East",
    image: "/images/mice_hero.png",
    blurb: "State-of-the-art conference halls, desert dune gala dinners, private skyscraper receptions, and VIP airport protocol.",
    highlights: ["World-Class MICE Conference Venues", "Desert Safari & Gala Dinner", "Burj Khalifa VIP Executive Lounge"],
  },
  usa: {
    name: "United States",
    region: "North America",
    image: "/images/usa_dest.png",
    blurb: "New York corporate summits, Napa Valley wine country retreats, and national park leadership expeditions.",
    highlights: ["Manhattan Executive Summit Venue", "Napa Valley Private Wine Estate Tour", "Yosemite Outdoor Team Expedition"],
  },
};

export async function generateStaticParams() {
  return Object.keys(destinationsMap).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = destinationsMap[slug];
  if (!dest) return { title: "Destination Details" };
  return {
    title: `${dest.name} Corporate Retreats & Travel`,
    description: dest.blurb,
  };
}

export default async function DestinationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dest = destinationsMap[slug] || destinationsMap["australia"];

  return (
    <div className="tt-root min-h-screen bg-[#f8f9fa] text-[#1c1c1a] antialiased pt-20">
      <Header />
      <main>
        {/* Banner */}
        <section className="relative min-h-[45vh] bg-[#0B1736] text-white flex items-center py-16">
          <div className="absolute inset-0 z-0">
            <Image
              src={dest.image}
              alt={dest.name}
              fill
              className="object-cover opacity-45"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1736] via-[#0B1736]/70 to-transparent" />
          </div>

          <div className="tt-container relative z-10 space-y-4 max-w-3xl">
            <span className="px-3 py-1 rounded-full bg-[#193B9D] text-white text-xs font-semibold">
              {dest.region}
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight">
              {dest.name} Corporate Retreats
            </h1>
            <p className="text-lg text-[#a0aec0] leading-relaxed">
              {dest.blurb}
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="tt-section bg-white">
          <div className="tt-container grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-8">
              <h2 className="font-display font-bold text-2xl text-[#0B1736]">Destination Highlights</h2>
              <div className="space-y-4">
                {dest.highlights.map((h) => (
                  <div key={h} className="p-4 rounded-xl bg-[#eef2f8] border border-[#e2e8f0] flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#193B9D] flex-shrink-0" />
                    <span className="font-medium text-[#1c1c1a] text-base">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-[#f8f9fa] border border-[#e2e8f0] space-y-6 shadow-md">
                <h3 className="font-display font-bold text-xl text-[#0B1736]">Plan a Trip to {dest.name}</h3>
                <p className="text-sm text-[#5a6474]">
                  Contact our travel architects for custom group itineraries, flight bookings, and MICE venue availability.
                </p>
                <Link
                  href={`/contact?destination=${encodeURIComponent(dest.name)}`}
                  className="tt-btn tt-btn-primary w-full text-center justify-center py-3.5"
                >
                  <span>Request Proposal</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F4A300]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
