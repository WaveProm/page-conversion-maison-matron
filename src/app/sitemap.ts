import type { MetadataRoute } from "next";
import { opengraph_image_path } from "@/lib/landing_metadata";
import { type service_path, service_paths } from "@/lib/service_path";
import { at_origin } from "@/lib/site_origin";

const last_modified: Record<service_path, Date> = {
  "/": new Date("2026-09-30"),
  "/fauteuils": new Date("2026-11-30"),
  "/canapes": new Date("2026-11-30"),
  "/restauration-meubles": new Date("2026-11-30"),
  "/sur-mesure": new Date("2026-11-30"),
  "/rideaux-sur-mesure": new Date("2026-11-27"),
};

const service_page_entry = (
  pathname: service_path,
): MetadataRoute.Sitemap[number] => ({
  url: at_origin(pathname),
  lastModified: last_modified[pathname],
  changeFrequency: "monthly",
  priority: pathname === "/" ? 1 : 0.9,
  images: [at_origin(opengraph_image_path)],
});

const sitemap = (): MetadataRoute.Sitemap => [
  ...service_paths.map(service_page_entry),
  {
    url: at_origin("/llms.txt"),
    lastModified: new Date("2026-10-01"),
    changeFrequency: "monthly",
    priority: 0.3,
  },
];

export default sitemap;
