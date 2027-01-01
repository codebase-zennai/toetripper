import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

function normalizeTravelType(value: unknown): "International" | "Domestic" {
  const normalizedValue = String(value || "").trim().toLowerCase();
  if (normalizedValue === "international") return "International";
  return "Domestic";
}

function getTravelTypeFromPackageRow(pkg: Record<string, unknown>): "International" | "Domestic" {
  const normalizedTravelType = normalizeTravelType(pkg.travel_type);
  if (pkg.travel_type) return normalizedTravelType;

  const normalizedCategory = String(pkg.category || "").toLowerCase();
  if (normalizedCategory.includes("international")) return "International";
  if (normalizedCategory.includes("domestic")) return "Domestic";

  return normalizedTravelType;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") || "published";

    let query = supabaseAdmin
      .from("packages")
      .select(`
        *,
        package_highlights(id, highlight, sort_order),
        package_itinerary(id, day_number, title, description),
        package_inclusions(id, item, sort_order),
        package_exclusions(id, item, sort_order),
        package_images(id, public_url, is_primary, sort_order)
      `)
      .order("sort_order", { ascending: true });

    if (status !== "all") {
      query = query.eq("status", status);
    }

    const { data: packages, error } = await query;

    if (error) throw error;

    const transformedPackages = (packages || []).map((pkg: Record<string, any>) => ({
      id: pkg.id,
      slug: pkg.slug,
      title: pkg.title,
      description: pkg.description,
      fullDescription: pkg.full_description,
      imageSrc: pkg.image_url,
      image: pkg.image_url,
      href: pkg.href || `/packages/${pkg.slug}`,
      destination: pkg.destination,
      cost: pkg.cost,
      duration: pkg.duration,
      category: pkg.category,
      travelType: getTravelTypeFromPackageRow(pkg),
      getYourGuideLink: pkg.get_your_guide_link || "",
      bestTime: pkg.best_time,
      difficulty: pkg.difficulty,
      groupSize: pkg.group_size,
      status: pkg.status,
      highlights: (pkg.package_highlights || [])
        .sort((a: any, b: any) => a.sort_order - b.sort_order)
        .map((h: any) => h.highlight),
      itinerary: (pkg.package_itinerary || [])
        .sort((a: any, b: any) => a.day_number - b.day_number)
        .map((i: any) => ({ day: i.day_number, title: i.title, description: i.description })),
      included: (pkg.package_inclusions || [])
        .sort((a: any, b: any) => a.sort_order - b.sort_order)
        .map((i: any) => i.item),
      excluded: (pkg.package_exclusions || [])
        .sort((a: any, b: any) => a.sort_order - b.sort_order)
        .map((e: any) => e.item),
    }));

    return NextResponse.json({ success: true, data: transformedPackages });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch packages";
    console.error("Error fetching packages:", error);
    return NextResponse.json({ error: "Failed to fetch packages", details: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      slug,
      title,
      description,
      fullDescription,
      imageSrc,
      destination,
      cost,
      duration,
      category,
      travelType,
      getYourGuideLink,
      bestTime,
      difficulty,
      groupSize,
      highlights,
      itinerary,
      included,
      excluded,
      status: pkgStatus,
    } = body;

    const packageData = {
      slug,
      title,
      description,
      full_description: fullDescription || "",
      image_url: imageSrc || "",
      href: `/packages/${slug}`,
      destination: destination || "",
      cost: Number(cost) || 0,
      duration: Number(duration) || 1,
      category: category || "",
      travel_type: normalizeTravelType(travelType),
      get_your_guide_link: (getYourGuideLink || "").trim(),
      best_time: bestTime || "",
      difficulty: difficulty || "Easy",
      group_size: groupSize || "",
      status: pkgStatus || "published",
    };

    const { data: pkg, error: pkgError } = await supabaseAdmin
      .from("packages")
      .upsert(packageData, { onConflict: "slug" })
      .select()
      .single();

    if (pkgError) throw pkgError;

    // Highlights
    if (highlights && Array.isArray(highlights)) {
      await supabaseAdmin.from("package_highlights").delete().eq("package_id", pkg.id);
      if (highlights.length > 0) {
        const rows = highlights.map((h: string, i: number) => ({
          package_id: pkg.id,
          highlight: h,
          sort_order: i,
        }));
        await supabaseAdmin.from("package_highlights").insert(rows);
      }
    }

    // Itinerary
    if (itinerary && Array.isArray(itinerary)) {
      await supabaseAdmin.from("package_itinerary").delete().eq("package_id", pkg.id);
      if (itinerary.length > 0) {
        const rows = itinerary.map((item: any) => ({
          package_id: pkg.id,
          day_number: item.day,
          title: item.title,
          description: item.description,
        }));
        await supabaseAdmin.from("package_itinerary").insert(rows);
      }
    }

    // Inclusions
    if (included && Array.isArray(included)) {
      await supabaseAdmin.from("package_inclusions").delete().eq("package_id", pkg.id);
      if (included.length > 0) {
        const rows = included.map((item: string, i: number) => ({
          package_id: pkg.id,
          item,
          sort_order: i,
        }));
        await supabaseAdmin.from("package_inclusions").insert(rows);
      }
    }

    // Exclusions
    if (excluded && Array.isArray(excluded)) {
      await supabaseAdmin.from("package_exclusions").delete().eq("package_id", pkg.id);
      if (excluded.length > 0) {
        const rows = excluded.map((item: string, i: number) => ({
          package_id: pkg.id,
          item,
          sort_order: i,
        }));
        await supabaseAdmin.from("package_exclusions").insert(rows);
      }
    }

    return NextResponse.json({ success: true, data: pkg });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Save failed";
    console.error("Error saving package:", error);
    return NextResponse.json({ error: "Save failed", details: message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { slug } = await request.json();
    const { error } = await supabaseAdmin.from("packages").delete().eq("slug", slug);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Delete failed";
    return NextResponse.json({ error: "Delete failed", details: message }, { status: 500 });
  }
}
