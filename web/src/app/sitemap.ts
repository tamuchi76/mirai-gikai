import type { MetadataRoute } from "next";
import { allBillIds } from "@/features/kumagaya/data";
import { env } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = env.webUrl.replace(/\/$/, "");
  return [
    { url: `${base}/` },
    { url: `${base}/bills` },
    { url: `${base}/terms` },
    { url: `${base}/privacy` },
    ...allBillIds().map((id) => ({ url: `${base}/bills/${id}` })),
  ];
}
