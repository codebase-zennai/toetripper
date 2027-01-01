import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import { ShieldCheck, Clock, RefreshCw, FileText, HelpCircle } from "lucide-react";

export const metadata = {
  title: "Cancellation & Refund Policy",
  description:
    "Review Toe Tripper's transparent cancellation timelines, refund processing policies, and force majeure contingency procedures.",
};

export default function CancellationPolicyPage() {
  return (
    <div className="tt-root min-h-screen bg-white text-[#1c1c1a] antialiased pt-20">
      <Header />
      <main>
        {/* Hero Banner */}
        <section className="bg-[#0B1736] text-white py-16 md:py-20">
          <div className="tt-container space-y-4 max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#F4A300] text-xs font-bold uppercase tracking-wider">
              Corporate Governance &amp; Consumer Protection
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Cancellation &amp; Refund Policy
            </h1>
            <p className="text-base sm:text-lg text-[#a0aec0] max-w-2xl leading-relaxed">
              We operate on transparent, predictable contractual terms. Our cancellation and refund guidelines are structured to protect both individual travelers and enterprise accounts.
            </p>
          </div>
        </section>

        {/* Content Body */}
        <section className="tt-section bg-white">
          <div className="tt-container max-w-4xl space-y-12">
            
            {/* Overview Principles */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#f8f9fa] border border-[#e2e8f0] space-y-3">
                <Clock className="w-8 h-8 text-[#193B9D]" />
                <h3 className="font-display font-bold text-lg text-[#0B1736]">Standard Timelines</h3>
                <p className="text-xs sm:text-sm text-[#5a6474] leading-relaxed">
                  Tiered refund percentages based on notice period prior to travel departure date.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#f8f9fa] border border-[#e2e8f0] space-y-3">
                <RefreshCw className="w-8 h-8 text-[#193B9D]" />
                <h3 className="font-display font-bold text-lg text-[#0B1736]">Corporate Credits</h3>
                <p className="text-xs sm:text-sm text-[#5a6474] leading-relaxed">
                  Option to convert eligible cancellation values into corporate credit notes valid for 12 months.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#f8f9fa] border border-[#e2e8f0] space-y-3">
                <ShieldCheck className="w-8 h-8 text-[#193B9D]" />
                <h3 className="font-display font-bold text-lg text-[#0B1736]">7-10 Day Turnaround</h3>
                <p className="text-xs sm:text-sm text-[#5a6474] leading-relaxed">
                  Refunds processed directly via original payment channel or corporate NEFT/RTGS bank transfer.
                </p>
              </div>
            </div>

            {/* Detailed Clauses */}
            <div className="space-y-8 text-[#334155] leading-relaxed">
              <div className="space-y-3 border-b border-[#e2e8f0] pb-6">
                <h2 className="font-display font-bold text-2xl text-[#0B1736]">
                  1. MICE &amp; Corporate Group Bookings
                </h2>
                <p className="text-sm sm:text-base">
                  Corporate offsites, leadership retreats, and MICE summits involve advance venue blockages, chartered ground transport, and international airline group ticketing. The following cancellation schedule applies:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-[#5a6474]">
                  <li><strong>45+ days prior to departure:</strong> 85% refund of total package value, minus non-refundable airline blocking deposits and administrative fees.</li>
                  <li><strong>30 to 44 days prior to departure:</strong> 60% refund of package value, or 75% credited towards a rescheduled offsite within 12 months.</li>
                  <li><strong>15 to 29 days prior to departure:</strong> 35% refund of package value.</li>
                  <li><strong>Less than 15 days:</strong> Strictly non-refundable due to contractual hotel and airline supplier release cut-offs.</li>
                </ul>
              </div>

              <div className="space-y-3 border-b border-[#e2e8f0] pb-6">
                <h2 className="font-display font-bold text-2xl text-[#0B1736]">
                  2. Curated Experiential Holidays &amp; Individual Bookings
                </h2>
                <p className="text-sm sm:text-base">
                  For private family journeys and customized experiential itineraries:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-[#5a6474]">
                  <li><strong>30+ days prior to travel:</strong> Full refund minus actual airline GDS cancellation penalties and a flat ₹5,000 per person planning retainer.</li>
                  <li><strong>15 to 29 days prior to travel:</strong> 50% package refund minus flight charges.</li>
                  <li><strong>7 to 14 days prior to travel:</strong> 25% package refund minus flight charges.</li>
                  <li><strong>Within 7 days of departure:</strong> Non-refundable.</li>
                </ul>
              </div>

              <div className="space-y-3 border-b border-[#e2e8f0] pb-6">
                <h2 className="font-display font-bold text-2xl text-[#0B1736]">
                  3. Flight Tickets, Visas &amp; Government Fees
                </h2>
                <p className="text-sm sm:text-base">
                  Airlines enforce independent fare rules. Refundable economy and business class fares will be credited per airline GDS guidelines minus carrier cancellation fees. Government visa processing fees, biometric appointment charges, and international tourist taxes (e.g. Bhutan SDF) are statutory and non-refundable once submitted to embassies.
                </p>
              </div>

              <div className="space-y-3 border-b border-[#e2e8f0] pb-6">
                <h2 className="font-display font-bold text-2xl text-[#0B1736]">
                  4. Force Majeure &amp; Unforeseen Contingencies
                </h2>
                <p className="text-sm sm:text-base">
                  In events beyond reasonable control—including airspace closures, weather emergencies, travel advisories, or geopolitical events—Toe Tripper will work proactively with airlines, DMCs, and hotel chains to waive cancellation fees, issue future travel vouchers, or reschedule itineraries without penalty.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="font-display font-bold text-2xl text-[#0B1736]">
                  5. Refund Initiation &amp; Processing
                </h2>
                <p className="text-sm sm:text-base">
                  To request a cancellation or refund, email your dedicated account executive or reach our compliance desk at{" "}
                  <a href="mailto:nikita@toetripper.com" className="text-[#193B9D] font-semibold underline">
                    nikita@toetripper.com
                  </a>{" "}
                  with your booking confirmation ID. Eligible refunds will be disbursed within 7 to 10 banking business days.
                </p>
              </div>
            </div>

          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

