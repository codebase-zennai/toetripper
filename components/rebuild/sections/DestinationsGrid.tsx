"use client";

import { useState } from "react";
import Image from "next/image";
import { Sparkles, Calendar, ArrowRight, ShieldCheck } from "lucide-react";
import CustomizeItineraryModal from "@/components/rebuild/ui/CustomizeItineraryModal";

export interface DestinationCardItem {
  slug: string;
  name: string;
  region: string;
  image: string;
  blurb: string;
}

const DEFAULT_DESTINATIONS: DestinationCardItem[] = [
  {
    slug: "india",
    name: "India",
    region: "India & Heritage",
    image: "/images/india_dest.jpg",
    blurb: "Royal Rajasthan palaces, serene Kerala backwaters, spiritual Varanasi ghats, Himalayan retreats, and Goa offsites.",
  },
  {
    slug: "iceland",
    name: "Iceland",
    region: "Nordic Region",
    image: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=800&auto=format&fit=crop&q=80",
    blurb: "Glaciers, volcanic hot springs, Northern lights, and dramatic landscapes.",
  },
  {
    slug: "australia",
    name: "Australia",
    region: "Asia Pacific",
    image: "/images/australia_dest.png",
    blurb: "Sydney Opera, coastal retreats, and wildlife adventures for corporate groups.",
  },
  {
    slug: "mauritius",
    name: "Mauritius",
    region: "Indian Ocean",
    image: "/images/mauritius_dest.png",
    blurb: "Pristine beaches, 5-star beachfront resorts, and catamaran sailing.",
  },
  {
    slug: "south-korea",
    name: "South Korea",
    region: "East Asia",
    image: "/images/korea_dest.png",
    blurb: "Futuristic technology hubs in Seoul and volcanic beauty in Jeju Island.",
  },
  {
    slug: "canada",
    name: "Canada",
    region: "North America",
    image: "/images/canada_dest.png",
    blurb: "Rocky Mountain glacier lodges, Banff offsites, and alpine team building.",
  },
  {
    slug: "dubai-uae",
    name: "Dubai, UAE",
    region: "Middle East",
    image: "/images/mice_hero.png",
    blurb: "World-class convention centers, desert galas, and luxury corporate care.",
  },
  {
    slug: "usa",
    name: "United States",
    region: "North America",
    image: "/images/usa_dest.png",
    blurb: "New York tech summits, California wine country retreats, and national parks.",
  },
  {
    slug: "japan",
    name: "Japan",
    region: "East Asia",
    image: "/images/japan_dest.jpg",
    blurb: "Tokyo innovation centers, Shinkansen transit, Kyoto shrines, and executive dining.",
  },
  {
    slug: "vietnam",
    name: "Vietnam",
    region: "Southeast Asia",
    image: "/images/vietnam_dest.jpg",
    blurb: "Halong Bay luxury cruises, Hanoi heritage culture, and coastal offsites in Da Nang.",
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    region: "Asia Pacific",
    image: "/images/new_zealand_dest.jpg",
    blurb: "Queenstown alpine adventures, Milford Sound scenic flights, and vineyard retreats.",
  },
  {
    slug: "bali-indonesia",
    name: "Bali",
    region: "Indonesia",
    image: "/images/bali_dest.jpg",
    blurb: "Tropical retreats, temple terraces, and holistic corporate wellness getaways.",
  },
  {
    slug: "maldives",
    name: "Maldives",
    region: "Indian Ocean",
    image: "/images/maldives_dest.jpg",
    blurb: "Overwater villas, azure lagoons, and exclusive luxury team hospitality.",
  },
];

interface DestinationsGridProps {
  initialDestinations?: DestinationCardItem[];
}

const REGION_TABS = [
  "All",
  "India",
  "Asia & Indian Ocean",
  "Middle East",
  "Europe & Nordic",
  "North America",
] as const;

function matchesTab(region: string, tab: (typeof REGION_TABS)[number]): boolean {
  if (tab === "All") return true;
  if (tab === "India") return region.toLowerCase().includes("india");
  if (tab === "Asia & Indian Ocean") {
    return ["asia", "indian ocean", "indonesia"].some((k) => region.toLowerCase().includes(k));
  }
  if (tab === "Middle East") return region.toLowerCase().includes("middle east");
  if (tab === "Europe & Nordic") {
    return ["nordic", "europe"].some((k) => region.toLowerCase().includes(k));
  }
  if (tab === "North America") return region.toLowerCase().includes("north america");
  return true;
}

export default function DestinationsGrid({ initialDestinations }: DestinationsGridProps) {
  const destinations = initialDestinations && initialDestinations.length > 0
    ? initialDestinations
    : DEFAULT_DESTINATIONS;

  const [activeTab, setActiveTab] = useState<(typeof REGION_TABS)[number]>("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState("");

  const filteredDestinations = destinations.filter((d) => matchesTab(d.region, activeTab));

  const handleOpenModal = (name: string) => {
    setSelectedDestination(name);
    setModalOpen(true);
  };

  return (
    <>
      <section id="destinations-grid" className="tt-section bg-white pb-24">
        <div className="tt-container space-y-10">
          {/* Region Filter Tabs (India first after All) */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {REGION_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                    isActive
                      ? "bg-[#10378E] text-white border-[#10378E] shadow-md"
                      : "bg-[#f8f9fa] text-[#0B1736] border-[#e2e8f0] hover:border-[#10378E]/40 hover:bg-white"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((dest) => (
              <div
                key={dest.slug}
                onClick={() => handleOpenModal(dest.name)}
                className="tt-card group bg-[#f8f9fa] border border-[#e2e8f0] rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Image container */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-200">
                    <Image
                      src={dest.image}
                      alt={dest.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#10378E]/90 backdrop-blur-xs text-white text-xs font-semibold shadow-sm">
                      {dest.region}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display font-bold text-2xl text-[#0B1736] group-hover:text-[#10378E] transition-colors">
                        {dest.name}
                      </h3>
                      <span className="w-8 h-8 rounded-full bg-[#10378E]/5 flex items-center justify-center text-[#10378E] group-hover:bg-[#10378E] group-hover:text-white transition-all">
                        <Sparkles className="w-4 h-4 text-[#F4A300]" />
                      </span>
                    </div>
                    <p className="text-sm text-[#5a6474] leading-relaxed line-clamp-2">
                      {dest.blurb}
                    </p>
                  </div>
                </div>

                {/* Card Action Button */}
                <div className="px-6 pb-6 pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenModal(dest.name);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#10378E] hover:bg-[#0B2560] text-white font-bold text-sm tracking-wide transition-all duration-200 shadow-md hover:shadow-lg group/btn cursor-pointer"
                  >
                    <span>Customize Itinerary</span>
                    <ArrowRight className="w-4 h-4 text-[#F4A300] transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pop up form modal */}
      <CustomizeItineraryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        destinationName={selectedDestination}
      />
    </>
  );
}
