"use client";

import { useState } from "react";
import { DockIcon, MapPin, Plane, X } from "lucide-react";
import { stripRichText } from "@/lib/utils/richText";
import { formatCategoryTags } from "@/lib/utils/categoryTags";

export default function PackagesCard({
  title,
  description,
  imageSrc,
  href = "/packages",
  destination,
  category,
  travelType,
  getYourGuideLink,
}: {
  title?: string;
  description?: string;
  imageSrc?: string | null;
  href?: string;
  destination?: string;
  category?: any;
  travelType?: string;
  getYourGuideLink?: string;
  cost?: number;
  duration?: number;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const summaryText = stripRichText(description);
  const categoryText = formatCategoryTags(category);
  const bookNowHref = getYourGuideLink?.trim() || href;

  return (
    <>
      <article className="group flex h-full flex-col overflow-hidden border border-transparent bg-white rounded-xl shadow-xs transition-all duration-300 hover:border-[#193B9D]">
        <div className="block overflow-hidden relative" aria-label={title}>
          <img
            src={imageSrc || "/Brand Kit for Toe Tripper/Toe Tripper Logo.png"}
            alt={title || "Package"}
            loading="lazy"
            className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] sm:h-80"
          />
        </div>

        <div className="flex flex-1 flex-col px-4 py-3">
          <div className="space-y-1">
            <p className="text-lg font-bold leading-tight text-[#0B1736]">
              {title}
            </p>

            <p className="h-12 overflow-hidden text-sm leading-6 text-[#5a6474]">
              {summaryText}
            </p>
          </div>

          <div className="mt-auto space-y-2 pt-3">
            {destination && (
              <div className="flex items-center gap-2 text-sm text-[#0B1736]/75">
                <MapPin className="h-4 w-4 shrink-0 text-[#193B9D]" />
                <span className="truncate">{destination}</span>
              </div>
            )}
            {categoryText && (
              <div className="flex items-center gap-2 text-sm text-[#0B1736]/75">
                <DockIcon className="h-4 w-4 shrink-0 text-[#193B9D]" />
                <span className="truncate">{categoryText}</span>
              </div>
            )}
            {travelType && (
              <div className="flex items-center gap-2 text-sm text-[#0B1736]/75">
                <Plane className="h-4 w-4 shrink-0 text-[#193B9D]" />
                <span className="truncate">{travelType}</span>
              </div>
            )}

            <div className="mt-3 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex w-full items-center justify-center border border-[#193B9D] bg-[#193B9D] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#F4A300] hover:text-[#0B1736] hover:border-[#F4A300] rounded-lg cursor-pointer"
              >
                Customize Your Itinerary
              </button>
              <a
                href={bookNowHref}
                target={getYourGuideLink ? "_blank" : undefined}
                rel={getYourGuideLink ? "noopener noreferrer" : undefined}
                className="inline-flex w-full items-center justify-center border border-[#cbd5e1] px-4 py-2 text-sm font-semibold text-[#0B1736] transition-colors duration-200 hover:bg-slate-100 rounded-lg text-center"
              >
                Book Now
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-xl font-bold text-[#0B1736] mb-2">
              Customize {title}
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Destination: {destination || "Bespoke Travel"}
            </p>
            <p className="text-xs text-slate-500 mb-4">
              Connect directly with our travel desk to craft your custom schedule, VIP transfers, and accommodations.
            </p>
            <a
              href="/#contact"
              onClick={() => setIsModalOpen(false)}
              className="block w-full py-2.5 text-center bg-[#193B9D] text-white font-semibold rounded-lg hover:bg-[#153182] transition-colors"
            >
              Contact Travel Concierge
            </a>
          </div>
        </div>
      )}
    </>
  );
}
