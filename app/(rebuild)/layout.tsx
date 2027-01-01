import type { ReactNode } from "react";
import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import ScrollProvider from "@/components/rebuild/animation/ScrollProvider";

/**
 * Rebuild route-group layout — clean, component-based chrome
 * (Header + Footer + Lenis smooth scroll). URLs are unaffected by the group.
 */
export default function RebuildLayout({ children }: { children: ReactNode }) {
  return (
    <div className="tt-root">
      <ScrollProvider />
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
