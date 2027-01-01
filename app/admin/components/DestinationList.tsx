"use client";

import React from "react";

export default function DestinationList({
  destinations,
  selectedDestinationSlug,
  setSelectedDestinationSlug,
  handleEditClick,
  handleDeleteClick,
  handleToggleTrending,
  togglingSlug,
}: {
  destinations: any[];
  selectedDestinationSlug: string | null;
  setSelectedDestinationSlug: (slug: string) => void;
  handleEditClick: (dest: any) => void;
  handleDeleteClick: (dest: any) => void;
  handleToggleTrending: (dest: any, checked: boolean) => void;
  togglingSlug?: string | null;
}) {
  if (destinations.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500">
        No destinations yet. Add one to control the trending section.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {destinations.map((destination) => {
        const isSelected = selectedDestinationSlug === destination.slug;
        return (
          <div
            key={destination.slug}
            className={`bg-white border rounded-xl p-5 transition-colors ${
              isSelected ? "border-[#193B9D] shadow-sm ring-2 ring-[#193B9D]/10" : "border-slate-200"
            }`}
          >
            <button
              type="button"
              onClick={() => setSelectedDestinationSlug(destination.slug)}
              className="w-full text-left cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      {destination.status}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      {destination.linkType || "blog"}
                    </span>
                    {destination.showInTrending && (
                      <span className="text-xs font-semibold uppercase tracking-wide text-[#193B9D] bg-[#193B9D]/10 px-2 py-0.5 rounded-full">
                        Trending
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[#0B1736]">{destination.name}</h3>
                  <p className="text-sm text-slate-500 mt-1">/{destination.slug}</p>
                  <p className="text-sm text-slate-600 mt-3 line-clamp-2">
                    {destination.excerpt || "No excerpt added yet."}
                  </p>
                </div>
                {destination.cardImage ? (
                  <img
                    src={destination.cardImage}
                    alt={destination.name}
                    className="w-20 h-20 rounded-lg object-cover border border-slate-200"
                  />
                ) : null}
              </div>
            </button>
            <div className="flex gap-3 mt-4 items-center flex-wrap">
              <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(destination.showInTrending)}
                  onChange={(e) => handleToggleTrending(destination, e.target.checked)}
                  disabled={togglingSlug === destination.slug}
                  className="h-4 w-4 rounded text-[#193B9D] focus:ring-[#193B9D]"
                />
                <span className="font-medium text-xs text-slate-700">Trending Destinations</span>
              </label>
              <button
                type="button"
                onClick={() => handleEditClick(destination)}
                className="px-4 py-2 bg-[#193B9D] text-white rounded-lg text-sm font-semibold cursor-pointer hover:bg-[#153182]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDeleteClick(destination)}
                className="px-4 py-2 border border-red-200 text-red-600 rounded-lg text-sm font-semibold cursor-pointer hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
