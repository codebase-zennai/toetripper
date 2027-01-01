import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Curated Experiential Holidays",
  description:
    "Tailor-made luxury vacations, immersive cultural journeys, and bespoke holiday experiences crafted with single-point accountability.",
};

export default function ExperientialHolidaysLayout({ children }: { children: React.ReactNode }) {
  return children;
}

