import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Testimonials & Reviews",
  description:
    "Read real testimonials and reviews from corporate leaders, HR heads, and travelers who planned offsites and holidays with Toe Tripper.",
};

export default function FeedbackLayout({ children }: { children: React.ReactNode }) {
  return children;
}

