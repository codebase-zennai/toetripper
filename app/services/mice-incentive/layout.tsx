import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MICE & Corporate Incentive Travel",
  description:
    "End-to-end management for international conferences, corporate offsites, reward trips, and executive team summits.",
};

export default function MiceLayout({ children }: { children: React.ReactNode }) {
  return children;
}

