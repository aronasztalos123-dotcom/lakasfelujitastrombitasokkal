import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const utak = ["", "/szolgaltatasok", "/galeria", "/arkalkulator", "/kapcsolat"];
  return utak.map((u) => ({
    url: `${site.domain}${u}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: u === "" ? 1 : 0.8,
  }));
}
