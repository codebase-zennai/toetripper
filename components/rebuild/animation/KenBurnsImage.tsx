"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

type KenBurnsImageProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
};

/**
 * Full-bleed background image with the legacy hero "Ken-Burns" settle:
 * scale 1.05 -> 1 over 1.5s, ease [0.12,0.23,0.5,1], delay 0.1s.
 * Respects prefers-reduced-motion (renders static).
 */
export default function KenBurnsImage({
  src,
  alt,
  priority = false,
  className,
  sizes = "100vw",
}: KenBurnsImageProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      style={{ position: "absolute", inset: 0, overflow: "hidden" }}
      initial={reduce ? false : { scale: 1.05 }}
      animate={reduce ? undefined : { scale: 1 }}
      transition={{ duration: 1.5, delay: 0.1, ease: [0.12, 0.23, 0.5, 1] }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        style={{ objectFit: "cover" }}
      />
    </motion.div>
  );
}
