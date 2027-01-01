"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

interface SubItem {
  label: string;
  href: string;
}

interface NavItem {
  id: string;
  label: string;
  href?: string;
  isDropdown?: boolean;
  items?: SubItem[];
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  {
    id: "services",
    label: "Services",
    isDropdown: true,
    items: [
      { label: "MICE and Events", href: "/services/mice-incentive" },
      { label: "Corporate Travel Desk", href: "/services/corporate-travels" },
      { label: "Experiential Holidays", href: "/services/experiential-holidays" },
    ],
  },
  {
    id: "journal",
    label: "Stories",
    isDropdown: true,
    items: [
      { label: "Client Testimonials", href: "/feedback" },
      { label: "Photo Booth & Gallery", href: "/gallery" },
    ],
  },
  { id: "contact", label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (id: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const toggleMobileSubmenu = (id: string) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const closeAll = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const isTransparent = isHome && !scrolled && !mobileMenuOpen;

  const linkColorClass = isTransparent
    ? "text-white/95 hover:text-[#F4A300]"
    : "text-[#111111] hover:text-[#193B9D]";

  const chevronColor = isTransparent
    ? "text-white/80"
    : "text-[#666666]";

  const typographyStyle: React.CSSProperties = {
    fontFamily: "var(--font-body), Inter, system-ui, -apple-system, sans-serif",
    fontSize: "17px",
    lineHeight: "1.5",
    fontWeight: 500,
    letterSpacing: "normal",
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? "bg-gradient-to-b from-black/60 via-black/25 to-transparent py-5 border-transparent"
          : "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#e2e8f0] py-3.5"
      }`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between">
        {/* Brand Logo - Aligned to Left */}
        <Link
          href="/"
          onClick={closeAll}
          className="group flex items-center gap-2 focus:outline-none flex-shrink-0"
          aria-label="Toe Tripper Home"
        >
          <div className="relative h-10 w-44 sm:h-11 sm:w-52 flex items-center">
            <Image
              src="/Brand Kit for Toe Tripper/Toe Tripper Logo.png"
              alt="Toe Tripper Logo"
              fill
              className="object-contain object-left transition-all duration-300 group-hover:scale-[1.02]"
              style={{
                filter: isTransparent ? "brightness(0) invert(1)" : "none",
                transition: "filter 0.3s ease, transform 0.2s ease",
              }}
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation - Aligned to Right, No surrounding box */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 ml-auto">
          {NAV_ITEMS.map((item) => {
            if (item.isDropdown && item.items) {
              const isOpen = activeDropdown === item.id;
              return (
                <div
                  key={item.id}
                  className="relative flex items-center"
                  onMouseEnter={() => handleMouseEnter(item.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    onClick={() => setActiveDropdown(isOpen ? null : item.id)}
                    className={`tt-nav-link gap-1.5 transition-colors cursor-pointer ${linkColorClass}`}
                    style={typographyStyle}
                    aria-expanded={isOpen}
                  >
                    <span style={typographyStyle}>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#F4A300]" : chevronColor
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full right-0 mt-1 min-w-[240px] rounded-xl bg-white border border-[#e2e8f0] py-2 px-1.5 shadow-xl z-50"
                      >
                        <div className="flex flex-col gap-1">
                          {item.items.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={closeAll}
                              className="tt-dropdown-item text-[#111111] hover:text-[#193B9D] hover:bg-[#f3f5f9] px-4 py-2.5 rounded-lg transition-colors"
                              style={typographyStyle}
                            >
                              <span style={typographyStyle}>{sub.label}</span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href || "/"}
                className={`tt-nav-link transition-colors ${linkColorClass}`}
                style={typographyStyle}
              >
                <span style={typographyStyle}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`lg:hidden w-10 h-10 rounded-lg border flex items-center justify-center focus:outline-none ml-auto ${
            isTransparent
              ? "border-white/40 text-white bg-black/20"
              : "border-[#e2e8f0] text-[#111111] bg-white"
          }`}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden border-t border-[#e2e8f0] bg-white overflow-hidden"
          >
            <div className="w-full px-6 py-6 space-y-4 max-h-[80vh] overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                if (item.isDropdown && item.items) {
                  const isExpanded = Boolean(mobileExpanded[item.id]);
                  return (
                    <div key={item.id} className="border-b border-[#f1f5f9] pb-3">
                      <button
                        type="button"
                        onClick={() => toggleMobileSubmenu(item.id)}
                        className="w-full flex items-center justify-between text-[#111111] py-2 text-left"
                        style={typographyStyle}
                      >
                        <span style={typographyStyle}>{item.label}</span>
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-[#193B9D]" : "text-[#718096]"
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 pt-2 space-y-2 overflow-hidden"
                          >
                            {item.items.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={closeAll}
                                className="block text-[#333333] hover:text-[#193B9D] py-1.5"
                                style={typographyStyle}
                              >
                                <span style={typographyStyle}>{sub.label}</span>
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <div key={item.id} className="border-b border-[#f1f5f9] pb-3">
                    <Link
                      href={item.href || "/"}
                      onClick={closeAll}
                      className="block text-[#111111] hover:text-[#193B9D] py-2"
                      style={typographyStyle}
                    >
                      <span style={typographyStyle}>{item.label}</span>
                    </Link>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
