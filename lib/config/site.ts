/**
 * Central site config for the rebuild.
 * NOTE: brand + nav mirror the legacy Trova design for the replica phase.
 * These get swapped to Toe Tripper values in the content-migration phase
 * (see docs/15-navigation-specification.md).
 */

export const site = {
  name: "Toe Tripper",
  tagline: "Corporate Travel, MICE & Experiential Holidays",
};

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Destinations", href: "/destinations" },
  { label: "Gallery", href: "/gallery" },
  { label: "Journal", href: "/journal" },
];

export const primaryCta: NavItem = { label: "Plan My Trip", href: "/contact" };

export const footerNav = {
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  cms: [
    { label: "Destinations", href: "/destinations" },
    { label: "Gallery", href: "/gallery" },
    { label: "Journal", href: "/journal" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms Of Service", href: "/terms-of-service" },
    { label: "404", href: "/404-preview" },
  ],
};
