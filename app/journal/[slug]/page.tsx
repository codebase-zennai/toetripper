import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import CtaBannerSection from "@/components/rebuild/sections/CtaBannerSection";
import { fetchBlogsFromSupabase } from "@/lib/data/supabaseData";

export async function generateStaticParams() {
  const posts = await fetchBlogsFromSupabase();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const posts = await fetchBlogsFromSupabase();
  const article = posts.find((p) => p.slug === slug);
  if (!article) return { title: "Journal Article" };
  const desc = "content" in article && typeof article.content === "string" && article.content
    ? article.content.slice(0, 155)
    : `Read insights on ${article.title} by Toe Tripper corporate travel specialists.`;
  return {
    title: article.title,
    description: desc,
  };
}

export default async function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = await fetchBlogsFromSupabase();
  const article = posts.find((p) => p.slug === slug) || posts[0];

  return (
    <div className="tt-root min-h-screen bg-[#f8f9fa] text-[#1c1c1a] antialiased pt-20">
      <Header />
      <main>
        {/* Article Banner Header */}
        <section className="bg-[#0B1736] text-white py-16">
          <div className="tt-container space-y-4 max-w-3xl">
            <Link href="/journal" className="inline-flex items-center gap-2 text-sm text-[#F4A300] font-semibold hover:underline">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Journal</span>
            </Link>

            <span className="px-3 py-1 rounded-full bg-[#193B9D] text-white text-xs font-semibold">
              {article.category}
            </span>

            <h1 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              {article.title}
            </h1>

            <div className="flex items-center gap-2 text-xs text-[#a0aec0]">
              <Clock className="w-3.5 h-3.5 text-[#F4A300]" />
              <span>{article.readTime}</span>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="tt-section bg-white">
          <div className="tt-container max-w-3xl space-y-8">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-lg bg-gray-200">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="prose prose-lg max-w-none text-[#5a6474] leading-relaxed space-y-6">
              <p>
                Planning high-impact corporate retreats requires aligning company culture, logistics, venue selection, and clear measurable ROI.
              </p>
              <p>
                At Toe Tripper, our corporate travel architects ensure every flight schedule, hotel block, and group activity is optimized for maximum employee engagement and operational efficiency.
              </p>
            </div>
          </div>
        </section>

        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
