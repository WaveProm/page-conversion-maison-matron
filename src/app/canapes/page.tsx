import { landing_metadata } from "@/lib/landing_metadata";
import { FabricsBlackWeekBanner } from "../_components/black_week_banners";
import { ServicePage } from "../_components/service_page";
import { Proof } from "../_components/verbatim";
import {
  LionHeadSofa,
  OxbloodChesterfield,
  ScissorsThroughLeather,
  TuftedLeatherSalon,
} from "../_components/visuals";

export const metadata = landing_metadata({
  pathname: "/canapes",
  title:
    "Restauration et rembourrage de canapés à Genève et Vaud, depuis 1921 | Maison Matron",
  description:
    "Votre canapé en tissu ou en cuir restauré et rembourré par nos tapissiers, à votre image. L'atelier vient à vous, c'est offert. Visite chez vous ❊ Conseil sur vos tissus",
});

const SofaRestoration = () => (
  <ServicePage
    path="/canapes"
    banner={<FabricsBlackWeekBanner />}
    hero={{
      visual: <TuftedLeatherSalon />,
      artisan: "Artisan tapissier",
      title: "Restauration et rembourrage de canapés",
      piece: "Votre canapé rembourré",
      material: "dans le tissu ou le cuir de votre choix",
    }}
    desire={{ work: "refaire votre canapé", finish: "s'occuper du transport" }}
    benefits={{
      title: "Votre canapé en cuir ou en tissu",
      verb: "porter",
      effort: "votre canapé est emporté à l'atelier",
      finish: "votre canapé est remis en place chez vous",
      proof: (
        <Proof by="Jean-Philippe">
          Notre canapé en cuir acheté il y a 15 ans. L'assise et les dossiers
          s'étaient affaissés. […] Nous avons récupéré un canapé comme neuf.
        </Proof>
      ),
      visual: (
        <>
          <OxbloodChesterfield />
          <LionHeadSofa />
        </>
      ),
    }}
    services={[
      {
        title: "Votre canapé en tissu, habillé de neuf",
        artisans: "tapissiers",
        work: "le retapissent dans le tissu que vous choisissez chez vous, parmi des milliers",
      },
      {
        title: "Votre canapé en cuir, restauré plutôt que remplacé",
        artisans: "tapissiers",
        work: "restaurent, réparent ou refont votre canapé en cuir, et vous gardez le canapé que vous aimez",
      },
    ]}
    sources={[{ kind: "fabrics", materials: "cuirs et de tissus" }]}
    process={{
      project: "canapé",
      material: "Un tissu ou un cuir",
      subject: "votre canapé",
      criteria:
        "son assise, son rembourrage, son tissu ou son cuir, et la restauration qui lui convient",
      workshop:
        "Nous emportons votre canapé à l'atelier, où nos tapissiers le restaurent",
      work: "la restauration",
      last_step: "Le retour",
      ready: "votre canapé est prêt",
      appointment: "son retour",
      handover: "nous ramenons votre canapé et le remettons en place",
      proof: (
        <Proof by="Hans" customer="cliente">
          Ravie du travail réalisé, mon canapé club est redevenu magnifique.
        </Proof>
      ),
    }}
    offer={{
      discount: "15\u00a0% sur tous les tissus",
      visual: <ScissorsThroughLeather />,
    }}
  />
);

export default SofaRestoration;
