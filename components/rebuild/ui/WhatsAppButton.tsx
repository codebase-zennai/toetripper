"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  phone?: string;
  message?: string;
}

export default function WhatsAppButton({
  phone = "919886689001",
  message = "Hi Toe Tripper, I would like to plan a trip / corporate enquiry.",
}: WhatsAppButtonProps) {
  const encodedMessage = encodeURIComponent(message);
  const waUrl = `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodedMessage}`;

  return (
    <motion.aside
      aria-label="Chat with Toe Tripper on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.8, type: "spring", stiffness: 260, damping: 20 }}
    >
      {/* Tooltip / Label */}
      <span
        className="hidden md:inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#0B1736]/90 backdrop-blur-md text-white text-xs font-semibold shadow-lg border border-white/10 group-hover:bg-[#0B1736] transition-colors pointer-events-none"
      >
        <span className="w-2 h-2 rounded-full bg-[#25D366] mr-2 animate-pulse" />
        Chat on WhatsApp
      </span>

      {/* Floating Action Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Connect on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl hover:shadow-2xl hover:bg-[#20ba59] transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 transform group-hover:scale-110 active:scale-95"
      >
        {/* Subtle Pulse Ripple */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/30 animate-ping -z-10 pointer-events-none" />

        {/* Official WhatsApp SVG Vector */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-7 h-7"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.53 7.03C9.36 7.03 9.09 7.09 8.87 7.33C8.65 7.57 8.02 8.16 8.02 9.37C8.02 10.58 8.9 11.75 9.02 11.91C9.14 12.07 10.74 14.68 13.27 15.68C15.37 16.5 15.8 16.34 16.26 16.3C16.72 16.26 17.73 15.7 17.94 15.11C18.15 14.52 18.15 14.02 18.09 13.91C18.03 13.8 17.86 13.74 17.61 13.62C17.36 13.5 16.14 12.9 15.91 12.82C15.68 12.74 15.52 12.7 15.35 12.94C15.18 13.19 14.7 13.74 14.55 13.91C14.41 14.08 14.26 14.1 14.01 13.98C13.76 13.86 12.96 13.59 12.01 12.75C11.27 12.09 10.77 11.28 10.63 11.03C10.49 10.78 10.61 10.65 10.73 10.53C10.84 10.42 10.98 10.23 11.11 10.09C11.24 9.94 11.28 9.83 11.36 9.67C11.44 9.5 11.4 9.36 11.34 9.24C11.28 9.12 10.78 7.9 10.58 7.39C10.38 6.9 10.18 6.97 10.02 6.96C9.88 6.95 9.71 7.03 9.53 7.03Z" />
        </svg>
      </a>
    </motion.aside>
  );
}

