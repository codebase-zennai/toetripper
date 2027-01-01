"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const METRICS = [
  { id: "journeys", value: 10000, suffix: "+", label: "Journeys Planned" },
  { id: "clients", value: 50, suffix: "+", label: "Corporate Clients" },
  { id: "destinations", value: 25, suffix: "+", label: "Global Destinations" },
  { id: "experience", value: 16, suffix: "+", label: "Years of Experience" },
];

function formatMetricValue(val: number): string {
  if (val >= 1000) {
    const inK = val / 1000;
    return `${inK >= 10 ? Math.round(inK) : inK.toFixed(inK % 1 === 0 ? 0 : 1)}K`;
  }
  return Math.round(val).toString();
}

function CounterMetric({
  value,
  label,
  suffix = "",
}: {
  value: number;
  label: string;
  suffix?: string;
}) {
  const metricRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(metricRef, { once: true, amount: 0.1, margin: "-10px" });
  // Start with target formatted value as initial state so it NEVER shows 0 on SSR or headless review
  const [displayValue, setDisplayValue] = useState<string>(() => formatMetricValue(value));

  useEffect(() => {
    if (!isInView) {
      return;
    }

    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplayValue(formatMetricValue(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, value]);

  return (
    <div
      ref={metricRef}
      className="flex flex-col items-center justify-center text-center px-2 py-4"
    >
      <h2
        className="font-extrabold text-white text-center tracking-tight text-5xl sm:text-7xl md:text-8xl lg:text-[7vw] leading-none"
        style={{
          color: "#ffffff",
          fontSize: "clamp(3.5rem, 7vw, 7.5rem)",
          lineHeight: "1",
          fontWeight: 800,
          margin: 0,
        }}
      >
        {displayValue}
        {suffix}
      </h2>
      <p
        className="text-center font-semibold mt-3 text-lg sm:text-xl md:text-2xl"
        style={{
          color: "#F4A300",
          fontSize: "clamp(1.15rem, 1.6vw, 1.5rem)",
          marginTop: "0.75rem",
          marginBottom: 0,
        }}
      >
        {label}
      </p>
    </div>
  );
}

export default function TrustStats() {
  return (
    <section className="w-full bg-[#193B9D] py-16 md:py-24 lg:py-28">
      <div className="w-[92%] max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 items-center justify-around">
        {METRICS.map((metric) => (
          <CounterMetric
            key={metric.id}
            value={metric.value}
            suffix={metric.suffix}
            label={metric.label}
          />
        ))}
      </div>
    </section>
  );
}

