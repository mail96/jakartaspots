import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { createClient } from "@supabase/supabase-js";

async function getSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours"); // setara revalidate setiap 1 jam

  const baseUrl = "https://jakartaspots.vercel.app";

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/guide`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tentang`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error("Sitemap: env Supabase belum terbaca.");
    return staticRoutes;
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  // Sesuaikan jika tabel places belum memiliki kolom updated_at
  const { data: places, error } = await supabase
    .from("places")
    .select("slug, updated_at")
    .eq("status", "published");

  if (error) {
    console.error("Sitemap gagal mengambil data places:", error.message);
    return staticRoutes;
  }

  const placeRoutes: MetadataRoute.Sitemap = (places ?? [])
    .filter((place) => Boolean(place.slug))
    .map((place) => ({
      url: `${baseUrl}/tempat/${place.slug}`,
      lastModified: place.updated_at ? new Date(place.updated_at) : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [...staticRoutes, ...placeRoutes];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return getSitemapEntries();
}