"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

interface DestinationItem {
  slug: string;
  name: string;
  country: string;
  cardImage: string;
  heroImage?: string;
  linkType?: string;
  instagramUrl?: string;
}

const FALLBACK_DESTINATIONS: DestinationItem[] = [
  {
    slug: "india",
    name: "India",
    country: "Heritage & Luxury",
    cardImage: "/images/india_dest.jpg",
  },
  {
    slug: "bali-indonesia",
    name: "Bali",
    country: "Indonesia",
    cardImage: "/images/bali_dest.jpg",
  },
  {
    slug: "maldives",
    name: "Maldives",
    country: "Indian Ocean",
    cardImage: "/images/maldives_dest.jpg",
  },
  {
    slug: "bhutan",
    name: "Bhutan",
    country: "Himalayas",
    cardImage: "/images/bhutan_dest.jpg",
  },
  {
    slug: "australia",
    name: "Australia",
    country: "Asia Pacific",
    cardImage: "/images/australia_dest.png",
  },
  {
    slug: "mauritius",
    name: "Mauritius",
    country: "Indian Ocean",
    cardImage: "/images/mauritius_dest.png",
  },
  {
    slug: "south-korea",
    name: "South Korea",
    country: "East Asia",
    cardImage: "/images/korea_dest.png",
  },
  {
    slug: "japan",
    name: "Japan",
    country: "East Asia",
    cardImage: "/images/japan_dest.jpg",
  },
  {
    slug: "vietnam",
    name: "Vietnam",
    country: "Southeast Asia",
    cardImage: "/images/vietnam_dest.jpg",
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    country: "Asia Pacific",
    cardImage: "/images/new_zealand_dest.jpg",
  },
  {
    slug: "canada",
    name: "Canada",
    country: "North America",
    cardImage: "/images/canada_dest.png",
  },
  {
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    cardImage: "/images/dubai_dest.png",
  },
];

export default function TrendingDestinationsScroller() {
  const [destinations, setDestinations] = useState<DestinationItem[]>(FALLBACK_DESTINATIONS);

  useEffect(() => {
    let active = true;

    const loadDestinations = async () => {
      try {
        const response = await fetch("/api/destinations?status=published&trending=true");
        const payload = await response.json();
        if (!active) return;
        if (payload.success && Array.isArray(payload.data) && payload.data.length > 0) {
          setDestinations(payload.data);
        }
      } catch (error) {
        console.error("Failed to load featured destinations", error);
      }
    };

    void loadDestinations();

    return () => {
      active = false;
    };
  }, []);

  const scrollItems = useMemo(() => [...destinations, ...destinations], [destinations]);

  return (
    <section className="py-16 md:py-24 bg-white relative flex-col items-center justify-center flex overflow-hidden border-b border-[#e2e8f0]" id="trending-destinations">
      <div className="px-4 sm:px-6">
        <div className="flex flex-col items-center gap-3 mb-10 md:mb-12">
          <span className="text-xs font-bold text-[#193B9D] uppercase tracking-wider">
            Explore The World
          </span>
          <h2 className="text-center font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#0B1736]">
            Trending Destinations
          </h2>
          <p className="max-w-3xl text-black/65 text-sm sm:text-base text-center">
            Discover our most popular getaways curated for unforgettable experiences
          </p>
        </div>
      </div>

      <div className="relative w-screen overflow-hidden">
        {/* Infinite Scroll Marquee Container */}
        <div className="flex flex-nowrap w-max animate-marquee pt-4 pb-6 md:pt-6 md:pb-8 items-center">
          {scrollItems.map((dest, idx) => (
            <div
              key={`${dest.slug}-${idx}`}
              className="flex-none flex justify-center pb-4 min-w-55 sm:min-w-65 md:min-w-80 lg:min-w-96 pr-5 sm:pr-8 md:pr-12"
            >
              <div
                className="group flex flex-col items-center gap-5 no-underline w-full cursor-pointer"
              >
                {/* Circle with destination photo */}
                <div className="dest-circle-wrap group-hover:-translate-y-2.5 group-hover:shadow-[0_15px_30px_rgba(15,15,15,0.25)] transition-all duration-500">
                  <img
                    src={dest.cardImage || dest.heroImage}
                    alt={dest.name}
                    className="dest-circle-img group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                {/* Name + country */}
                <div className="flex flex-col items-center gap-1 text-center">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-[#0B1736] border-b-2 border-transparent group-hover:border-[#F4A300] pb-1 transition-all duration-300 whitespace-nowrap">
                    {dest.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-black/50 font-medium tracking-wide uppercase">
                    {dest.country}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 sm:px-6">
        <style dangerouslySetInnerHTML={{
          __html: `
          @keyframes marquee {
            0%   { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 35s linear infinite !important;
            will-change: transform;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }

          /* Circle wrapper — mirrors the original round shape */
          .dest-circle-wrap {
            width: clamp(8rem, 28vh, 14rem);
            height: clamp(8rem, 28vh, 14rem);
            border-radius: 50%;
            overflow: hidden;
            flex-shrink: 0;
            box-shadow: 0 8px 24px rgba(0,0,0,0.08);
            position: relative;
          }

          .dest-circle-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }

          @media (max-width: 768px) {
            .animate-marquee {
              animation: marquee 25s linear infinite !important;
            }
          }
        `}} />
      </div>
    </section>
  );
}
