export type service_path =
  | "/"
  | "/fauteuils"
  | "/canapes"
  | "/restauration-meubles"
  | "/sur-mesure"
  | "/rideaux-sur-mesure";

export type service_page_path = Exclude<service_path, "/">;

export const form_id = (path: service_page_path) => path.slice(1);
