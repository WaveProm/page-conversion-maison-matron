import { landing_metadata } from "@/lib/landing_metadata";
import { ServicePage } from "../_components/service_page";
import { Proof } from "../_components/verbatim";
import { SunlightThroughBlinds } from "../_components/visuals";

export const metadata = landing_metadata({
  pathname: "/stores-sur-mesure",
  title: "Stores sur mesure à Genève et Vaud, depuis 1921 | Maison Matron",
  description:
    "Vos stores d'intérieur sur mesure, en tissu ou en bois, fabriqués par nos soins et posés chez vous. L'atelier vient à vous, c'est offert. Visite chez vous ❊ Conseil sur vos tissus",
});

const CustomBlinds = () => (
  <ServicePage
    path="/stores-sur-mesure"
    advice="Conseil sur vos tissus"
    hero={{
      visual: <SunlightThroughBlinds />,
      artisan: "Artisan",
      title: "Stores sur mesure",
      piece: "Vos stores fabriqués",
      material: "dans le tissu ou le bois de votre choix",
    }}
    desire={{ work: "fabriquer vos stores", finish: "les poser chez vous" }}
    benefits={{
      title: "Vos stores sur mesure",
      verb: "mesurer",
      effort: "vos fenêtres sont mesurées sur place",
      finish: "vos stores sont posés chez vous",
    }}
    services={[
      {
        title: "Des stores ajustés à vos fenêtres",
        proof: (
          <Proof by="Stephan">Tissu de qualité, finitions impeccables</Proof>
        ),
        artisans: "artisans",
        work: "fabriquent chaque store à vos mesures, en tissu ou en bois",
      },
    ]}
    sourcing={{ kind: "fabrics" }}
    process={{
      project: "stores",
      material: "Un tissu ou un bois",
      subject: "vos fenêtres",
      criteria: "leurs mesures, et la pose qui leur convient",
      workshop: "Nous fabriquons vos stores à vos mesures",
      work: "la fabrication",
      last_step: "La pose",
      ready: "vos stores sont prêts",
      appointment: "la pose",
      handover: "nous posons vos stores",
    }}
    offer="15 % sur tous les tissus"
  />
);

export default CustomBlinds;
