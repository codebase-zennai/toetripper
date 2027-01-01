import { getSupabaseClient } from "@/lib/supabase";
import { featuredHikesData, journalSectionData, testimonialsSectionData, HikeItem } from "./home";

export async function fetchPackagesFromSupabase(): Promise<HikeItem[]> {
  const client = getSupabaseClient();
  if (!client) return featuredHikesData;

  try {
    const { data, error } = await client
      .from("packages")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return featuredHikesData;
    }

    return data.map((pkg: any) => ({
      id: pkg.id || pkg.slug,
      slug: pkg.slug,
      name: pkg.title || pkg.name,
      price: pkg.cost
        ? String(pkg.cost).startsWith("₹") || String(pkg.cost).toLowerCase().includes("starting from")
          ? pkg.cost
          : `Starting from ₹${pkg.cost}`
        : "Starting from ₹95,000",
      pricePeriod: "/ per delegate",
      difficulty: (pkg.difficulty as any) || "Moderate",
      days: pkg.duration ? `${pkg.duration} Days` : "5 Days",
      category: (pkg.category as any) || "Corporate & MICE",
      blurb: pkg.description || pkg.full_description || "",
      image: pkg.image_url || pkg.imageSrc || "/images/corporate_travel_hero.png",
      location: pkg.destination || "Global Destination",
    }));
  } catch {
    return featuredHikesData;
  }
}

export async function fetchPackageBySlug(slug: string): Promise<HikeItem | null> {
  const packages = await fetchPackagesFromSupabase();
  const match = packages.find((p) => p.slug === slug);
  if (match) return match;
  return featuredHikesData[0];
}

export async function fetchBlogsFromSupabase() {
  const client = getSupabaseClient();
  if (!client) return journalSectionData.posts;

  try {
    const { data, error } = await client
      .from("blogs")
      .select("*")
      .eq("status", "published")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return journalSectionData.posts;
    }

    return data.map((b: any) => ({
      slug: b.slug,
      title: b.title,
      category: b.category || "MICE Strategy",
      readTime: b.read_time || "4 min read",
      image: b.image_url || "/images/corporate_desk.jpg",
      content: b.content || b.description || "",
    }));
  } catch {
    return journalSectionData.posts;
  }
}

export async function fetchTestimonialsFromSupabase() {
  const client = getSupabaseClient();
  if (!client) return testimonialsSectionData.testimonials;

  try {
    const { data, error } = await client
      .from("testimonials")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return testimonialsSectionData.testimonials;
    }

    return data.map((t: any, idx: number) => ({
      id: String(t.id || idx + 1),
      quote: t.quote || t.content,
      name: t.name,
      trip: t.trip || t.role || "Executive Traveler",
      rating: t.rating || 5,
      avatar: t.avatar_url || "/Brand Kit for Toe Tripper/Toe Tripper Logo Icon.png",
    }));
  } catch {
    return testimonialsSectionData.testimonials;
  }
}
