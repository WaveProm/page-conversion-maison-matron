export const service_paths = [
  "/",
  "/fauteuils",
  "/canapes",
  "/restauration-meubles",
  "/sur-mesure",
  "/rideaux-sur-mesure",
] as const;

export type service_path = (typeof service_paths)[number];

export type service_page_path = Exclude<service_path, "/">;
