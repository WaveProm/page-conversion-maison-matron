import "server-only";
import { page_key, page_name_of } from "@/lib/gads/origin_rule";
import { service_paths } from "@/lib/service_path";

const unknown_page = "inconnue";

const known_pages: readonly string[] = service_paths.map(page_name_of);

export const source_page_of = (form_data: FormData): string => {
  const submitted = form_data.get(page_key);
  return typeof submitted === "string" && known_pages.includes(submitted)
    ? submitted
    : unknown_page;
};
