"use client";

import { useEffect, useState } from "react";
import "@/app/feedback/feedback.css";
import TestimonialCard, {
  TestimonialItem,
} from "@/components/rebuild/ui/TestimonialCard";
import { Sparkles } from "lucide-react";

function getEmbedUrl(url?: string | null): string | null {
  if (!url) return null;

  // Instagram parsing
  const instaMatch = url.match(/instagram\.com\/(?:p|reel)\/([a-zA-Z0-9_-]+)/i);
  if (instaMatch) {
    return `https://www.instagram.com/p/${instaMatch[1]}/embed`;
  }

  // LinkedIn parsing
  const linkedinMatch =
    url.match(/linkedin\.com\/posts\/[a-zA-Z0-9_-]+(?:-|_)(\d+)/i) ||
    url.match(/linkedin\.com\/posts\/activity-(\d+)/i) ||
    url.match(/linkedin\.com\/feed\/update\/urn:li:activity:(\d+)/i) ||
    url.match(/linkedin\.com\/feed\/update\/urn:li:share:(\d+)/i);
  if (linkedinMatch) {
    return `https://www.linkedin.com/embed/feed/update/urn:li:share/${linkedinMatch[1]}`;
  }

  if (
    url.includes("instagram.com/p/") ||
    url.includes("instagram.com/reel/") ||
    url.includes("linkedin.com/embed")
  ) {
    return url;
  }

  return null;
}

const FALLBACK_CLIENT_RECOMMENDATIONS: TestimonialItem[] = [
  {
    id: "ad8e8844-0aa1-419f-9d2f-685ab05ec5e7",
    name: "Kali Sayak Mukherjee",
    destination: "Head, Creative Marketing, APAC & ANZ Prime Video | 40 Under 40 IMPACT 2025",
    rating: 5,
    message:
      "We had a great experience with Nikita and her team for managing multiple visas and tickets at very short notice. They secured visas for my wife and our 3-year-old toddler in less than a week. The team is extremely efficient, calm, detail-oriented, and always goes the extra mile. I would absolutely recommend Toe Tripper to anyone seeking travel solutions.",
    image_url: null,
  },
  {
    id: "126f7af9-dfdc-46f9-bdfe-195743c098bb",
    name: "Will Hayllar",
    destination: "Global Managing Partner at OC&C Strategy Consultants",
    rating: 5,
    message:
      "Nikita did a fabulous job helping us plan two different holidays in India, piecing together complex itineraries including IPL matches, palace visits, safaris, bike tours, and beach relaxation. Everything ran smoothly thanks to her attentive planning.",
    image_url: null,
  },
  {
    id: "e44c2084-213c-4b36-a36c-94ebf5c71128",
    name: "Mohammad Shuaib",
    destination: "Director & Business Head",
    rating: 5,
    message:
      "Planning corporate summits and leisure extensions with Toe Tripper has always been exceptional. The precision in ground coordination, personalized attention to every delegate, and transparent handling have set a new benchmark.",
    image_url: null,
  },
  {
    id: "prasad-palyekar-rec",
    name: "Prasad Palyekar",
    destination: "Senior Executive, Enterprise Solutions",
    rating: 5,
    message:
      "Nikita and the Toe Tripper team went above and beyond for our international retreat. The prompt responses, even across different time zones, and attention to every traveler's preferences made our experience truly seamless.",
    image_url: null,
  },
  {
    id: "anushka-braganza-rec",
    name: "Anushka Braganza",
    destination: "Creative Director & Producer",
    rating: 5,
    message:
      "Toe Tripper created an unforgettable experiential holiday for our family. Every hotel, guide, and offbeat experience recommended by Nikita was spot on. Highly recommended!",
    image_url: null,
  },
  {
    id: "ria-j-rec",
    name: "Ria J.",
    destination: "Strategy & Operations Lead",
    rating: 5,
    message:
      "Unmatched efficiency and warm, personalized hospitality. Toe Tripper handled our complex multi-city bookings and emergency rescheduling without a single hitch.",
    image_url: null,
  },
];

export default function TestimonialsSection() {
  const [recommendations, setRecommendations] = useState<TestimonialItem[]>(
    FALLBACK_CLIENT_RECOMMENDATIONS
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    fetch("/api/testimonials")
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return;
        if (Array.isArray(data) && data.length > 0) {
          // Filter for actual client recommendations and exclude social media posts
          const filtered = data.filter(
            (t: any) =>
              t.name &&
              t.message &&
              t.destination !== "Toe Tripper Recommendation" &&
              getEmbedUrl(t.destination) === null
          );
          if (filtered.length > 0) {
            setRecommendations(filtered);
          }
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch recommendations:", err);
        if (mounted) setIsLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (!isLoading && recommendations.length === 0) {
    return null;
  }

  return (
    <section className="section bg-[#f7f9f4] py-16 border-t border-[#e2e8f0]/60 relative overflow-hidden">
      <div
        className="padding-4-5rem px-4 sm:px-8 lg:px-12"
        style={{ maxWidth: "1600px", margin: "0 auto" }}
      >
        {/* Section Header */}
        <div
          className="section-header"
          style={{
            marginBottom: "2.5rem",
            textAlign: "center",
            width: "100%",
            maxWidth: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#193B9D]/10 text-[#193B9D] border border-[#193B9D]/20 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F4A300]" />
            <span>Client Recommendations</span>
          </div>

          <h2
            className="w-full text-center text-3xl sm:text-4xl lg:text-[2.6vw] leading-tight mx-auto font-bold"
            style={{ color: "#0B1736" }}
          >
            What Our Clients Say
          </h2>

          <p
            className="w-full text-center text-base sm:text-lg leading-relaxed mx-auto"
            style={{
              color: "#5a6474",
              fontSize: "0.95rem",
              maxWidth: "680px",
              marginTop: "0.75rem",
            }}
          >
            Discover the experiences of our distinguished clients. From seamless
            visa processing to meticulously curated travel itineraries and bespoke
            retreats.
          </p>
        </div>

        {/* 2-Row Horizontal Scroll Grid from feedback.css */}
        <div className="direct-reviews-grid">
          {recommendations.map((rec, index) => (
            <TestimonialCard
              key={rec.id || `rec-${index}`}
              rec={rec}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
