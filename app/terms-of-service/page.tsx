import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Terms of Service",
  description:
    "Review Toe Tripper's corporate booking terms, cancellation policies, SLA commitments, and terms of service.",
};

export default function TermsOfServicePage() {
  return (
    <div className="tt-root min-h-screen bg-[#f8f9fa] text-[#1c1c1a] antialiased pt-20">
      <Header />
      <main>
        <section className="bg-[#0B1736] text-white py-16">
          <div className="tt-container space-y-3 max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#F4A300] text-xs font-bold uppercase tracking-wider">
              Legal Agreement
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Terms of Service
            </h1>
            <p className="text-sm sm:text-base text-[#a0aec0]">
              Effective Date: November 2026 · Toe Tripper Travel Agency
            </p>
          </div>
        </section>

        <section className="tt-section bg-white">
          <div className="tt-container max-w-4xl space-y-8 text-[#334155] text-base leading-relaxed">
            
            <div className="space-y-3 border-b border-[#e2e8f0] pb-6">
              <h2 className="font-display font-bold text-2xl text-[#0B1736]">1. Booking &amp; Corporate Service Agreements</h2>
              <p>
                All corporate travel arrangements, flight ticketing, hotel reservations, and MICE (Meetings, Incentives, Conferences, Exhibitions) event management provided by Toe Tripper are governed by confirmed quotation schedules, statements of work (SOWs), or signed corporate master service agreements.
              </p>
            </div>

            <div className="space-y-3 border-b border-[#e2e8f0] pb-6">
              <h2 className="font-display font-bold text-2xl text-[#0B1736]">2. Invoicing &amp; GST Compliance</h2>
              <p>
                Toe Tripper provides 100% itemized Goods and Services Tax (GST) invoices compliant with Indian tax statutes. State-specific GSTIN input tax credit (ITC) reconciliation is provided under relevant SAC codes (including SAC 998596 for event organization and SAC 9964 for passenger transport).
              </p>
            </div>

            <div className="space-y-3 border-b border-[#e2e8f0] pb-6">
              <h2 className="font-display font-bold text-2xl text-[#0B1736]">3. Cancellation &amp; Refund Policy</h2>
              <p>
                Cancellations, schedule modifications, and credit conversions are strictly governed by our dedicated policy. Please review our comprehensive timelines and refund procedures:
              </p>
              <div className="pt-2">
                <Link
                  href="/cancellation-policy"
                  className="inline-flex items-center gap-1.5 text-[#193B9D] font-bold hover:underline"
                >
                  <span>View Dedicated Cancellation &amp; Refund Policy</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="space-y-3 border-b border-[#e2e8f0] pb-6">
              <h2 className="font-display font-bold text-2xl text-[#0B1736]">4. Service Level Agreements (SLAs)</h2>
              <p>
                Our 24/7 Corporate Travel Desk operates with defined service response times:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-[#5a6474]">
                <li>CXO &amp; Emergency Travel modifications: Rapid response window.</li>
                <li>Routine domestic corporate flight/hotel quotes: Within 2 business hours.</li>
                <li>Comprehensive international MICE proposals: Within 48 business hours.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-2xl text-[#0B1736]">5. Contact &amp; Legal Notices</h2>
              <p>
                Formal notices regarding these Terms may be served to our registered office:
                <br />
                <strong>Toe Tripper Travel Agency</strong>
                <br />
                Mehta House, Dhobitalao, Mumbai 400002, India
                <br />
                Email:{" "}
                <a href="mailto:nikita@toetripper.com" className="text-[#193B9D] font-semibold underline">
                  nikita@toetripper.com
                </a>
              </p>
            </div>

          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
