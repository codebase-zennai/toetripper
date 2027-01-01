"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface HeroButtonProps {
  text: string;
  url: string;
  className?: string;
}

export default function HeroButton({ text, url, className = "" }: HeroButtonProps) {
  return (
    <Link
      href={url}
      className={`button-with-circle-icon group ${className}`}
    >
      <span className="button-text">{text}</span>
      <span className="button-text-absolute" aria-hidden="true">
        {text}
      </span>
      <div className="button-arrow-wrapper">
        <ArrowUpRight className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </Link>
  );
}
