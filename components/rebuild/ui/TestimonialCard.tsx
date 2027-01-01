"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck } from "lucide-react";

export interface TestimonialItem {
  id?: string | number;
  name: string;
  destination?: string;
  rating: number;
  message?: string;
  text?: string;
  image_url?: string | null;
}

export function getInitials(name: string): string {
  if (!name) return "TT";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Deterministic executive color palettes based on name hash
const AVATAR_GRADIENTS = [
  "linear-gradient(135deg, #0B1736 0%, #193B9D 100%)",
  "linear-gradient(135deg, #193B9D 0%, #0B1736 100%)",
  "linear-gradient(135deg, #0f2b66 0%, #1e40af 100%)",
  "linear-gradient(135deg, #1e1b4b 0%, #193B9D 100%)",
  "linear-gradient(135deg, #0B1736 0%, #312e81 100%)",
];

export function getAvatarGradient(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash << 5) - hash + name.charCodeAt(i);
    hash |= 0;
  }
  return AVATAR_GRADIENTS[Math.abs(hash) % AVATAR_GRADIENTS.length];
}

export default function TestimonialCard({
  rec,
  index,
}: {
  rec: TestimonialItem;
  index: number;
}) {
  const quoteText = rec.message || rec.text || "";
  const initials = getInitials(rec.name);
  const gradient = getAvatarGradient(rec.name);

  return (
    <motion.div
      className="direct-review-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      whileHover={{ y: -4 }}
      style={{
        backgroundColor: "#ffffff",
        padding: "1.75rem",
        borderRadius: "16px",
        border: "1px solid #e2e8f0",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: "0 4px 20px rgba(15, 23, 42, 0.06)",
        height: "100%",
        transition: "all 0.25s ease",
      }}
    >
      <div>
        {/* Rating stars & verified security badge */}
        <div
          className="card-top"
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "1rem",
            alignItems: "center",
          }}
        >
          <div className="stars-row" style={{ display: "flex", gap: "3px" }}>
            {[...Array(rec.rating || 5)].map((_, i) => (
              <Star key={i} size={15} fill="#F4A300" color="#F4A300" />
            ))}
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "#059669",
              backgroundColor: "#ecfdf5",
              padding: "2px 8px",
              borderRadius: "9999px",
            }}
          >
            <ShieldCheck size={14} color="#059669" strokeWidth={2} />
            <span>Verified Recommendation</span>
          </div>
        </div>

        {/* Full Authentic Quote - displayed completely without truncation */}
        <p
          className="review-message"
          style={{
            color: "#334155",
            fontSize: "0.935rem",
            lineHeight: "1.65",
            fontStyle: "italic",
            marginBottom: "1.25rem",
            whiteSpace: "pre-wrap",
          }}
        >
          &ldquo;{quoteText}&rdquo;
        </p>
      </div>

      {/* Executive Meta: Corporate Initials Monogram & Official Designation */}
      <div
        className="review-meta"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.85rem",
          borderTop: "1px solid #f1f5f9",
          paddingTop: "1rem",
          marginTop: "auto",
        }}
      >
        {/* Verified Initials Avatar */}
        {rec.image_url && !rec.image_url.includes("unsplash.com") && !rec.image_url.includes("media.licdn.com") ? (
          <div
            style={{
              position: "relative",
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              flexShrink: 0,
              overflow: "hidden",
              border: "2px solid #e2e8f0",
            }}
          >
            <img
              src={rec.image_url}
              alt={rec.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "50%",
              }}
            />
          </div>
        ) : (
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              flexShrink: 0,
              background: gradient,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#F4A300",
              fontWeight: 800,
              fontSize: "0.95rem",
              letterSpacing: "0.5px",
              boxShadow: "0 2px 8px rgba(11, 23, 54, 0.2)",
              border: "2px solid #ffffff",
            }}
          >
            {initials}
          </div>
        )}

        <div style={{ minWidth: 0, flex: 1 }}>
          <h4
            className="client-name"
            style={{
              color: "#0B1736",
              fontSize: "0.925rem",
              fontWeight: "700",
              margin: "0 0 2px 0",
              lineHeight: "1.3",
            }}
          >
            {rec.name}
          </h4>
          <span
            className="client-destination"
            style={{
              color: "#64748b",
              fontSize: "0.78rem",
              display: "block",
              lineHeight: "1.35",
            }}
          >
            {rec.destination || "Client"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
