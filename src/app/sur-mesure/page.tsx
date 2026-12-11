import { landing_metadata } from "@/lib/landing_metadata";
import { ServicePage } from "../_components/service_page";
import {
  BurlSideboard,
  CarpenterAtWork,
  FiveChairs,
  TeakSideboard,
} from "../_components/visuals";
import {
  WoodBlackWeekBanner,
  WoodBlackWeekOffer,
} from "../_components/wood_black_week_offer";

export const metadata = landing_metadata({
  pathname: "/sur-mesure",
  title:
    "Meubles et chaises sur mesure à Genève et Vaud, depuis 1921 | Maison Matron",
  description:
    "Vos meubles et chaises sur mesure, façonnés à la main en pièce unique, avec le dernier chaisier de Suisse. L'atelier vient à vous, c'est offert. Visite chez vous ❊ Conseil sur vos bois et tissus",
});

const CustomFurniture = () => (
  <ServicePage
    path="/sur-mesure"
    banner={<WoodBlackWeekBanner />}
    hero={{
      visual: <BurlSideboard />,
      artisan: "Artisan ébéniste",
      title: "Meubles et chaises sur mesure",
      piece: "Votre meuble fabriqué",
      material: "dans le bois et le tissu de votre choix",
    }}
    desire={{ work: "fabriquer votre meuble", finish: "le livrer chez vous" }}
    benefits={{
      title: "Votre meuble sur mesure",
      verb: "mesurer",
      effort: "votre intérieur est mesuré sur place",
      finish: "votre meuble est livré et mis en place chez vous",
      visual: (
        <>
          <TeakSideboard />
          <CarpenterAtWork />
        </>
      ),
    }}
    services={[
      {
        title: "Votre meuble unique au monde",
        artisans: "ébénistes",
        work: "fabriquent chaque meuble à vos mesures, dans les bois et les tissus que vous choisissez",
      },
    ]}
    sources={[
      {
        kind: "chairmaker",
        visual: <FiveChairs />,
        title: "Vos chaises sur mesure, par le dernier chaisier de Suisse",
      },
      { kind: "fabrics" },
    ]}
    process={{
      project: "meuble",
      material: "Un bois ou un tissu",
      subject: "votre intérieur",
      criteria: "ses mesures, et le meuble qui lui convient",
      workshop:
        "Nos ébénistes fabriquent votre meuble à vos mesures, à l'atelier",
      work: "la fabrication",
      duration: "3 à 6 mois",
      last_step: "La livraison",
      ready: "votre meuble est prêt",
      appointment: "sa livraison",
      handover: "nous livrons votre meuble et le mettons en place",
    }}
    offer={<WoodBlackWeekOffer />}
  />
);

export default CustomFurniture;
