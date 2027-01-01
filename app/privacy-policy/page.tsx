import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Toe Tripper safeguards customer information, data privacy, and corporate travel itinerary confidentiality.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="tt-root min-h-screen bg-[#f8f9fa] text-[#1c1c1a] antialiased pt-20">
      <Header />
      <main>
        <section className="bg-[#0B1736] text-white py-14">
          <div className="tt-container space-y-2 max-w-3xl">
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-sm text-[#a0aec0]">Last updated: 2026</p>
          </div>
        </section>

        <section className="tt-section bg-white">
          <div className="tt-container max-w-3xl space-y-6 text-[#5a6474] text-base leading-relaxed">
            <h2 className="font-display font-bold text-2xl text-[#0B1736]">1. Data Collection</h2>
            <p>
              Toe Tripper collects corporate contact details, delegate travel preferences, passport data, and flight logistics strictly for fulfilling travel itineraries and MICE event operations.
            </p>

            <h2 className="font-display font-bold text-2xl text-[#0B1736]">2. Data Protection</h2>
            <p>
              We implement industry-standard encryption protocols and secure Supabase database infrastructure to protect your personal and corporate information.
            </p>

            <h2 className="font-display font-bold text-2xl text-[#0B1736]">3. Contact Us</h2>
            <p>
              If you have any questions regarding our Privacy Policy, please contact our data officer at nikita@toetripper.com.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
