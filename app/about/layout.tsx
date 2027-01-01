import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Structured Travel Partner",
  description:
    "Learn about Toe Tripper's vision, leadership, and disciplined execution in delivering corporate travel, MICE events, and bespoke holidays.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}

