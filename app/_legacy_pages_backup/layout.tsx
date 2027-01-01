import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FramerAppear from "@/components/FramerAppear";

/**
 * Legacy route-group layout: preserves the original mechanical Framer-export
 * chrome (Header/Footer + FramerAppear + Framer scaffold div) for the pages
 * that have not yet been rebuilt. Route groups do not affect URLs.
 */
export default function LegacyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      id="main"
      data-framer-hydrate-v2=""
      data-framer-ssr-released-at="2026-08-23T05:49:10.021Z"
    >
      <Header />
      {children}
      <Footer />
      <FramerAppear />
    </div>
  );
}
