import { landing_metadata } from "@/lib/landing_metadata";
import {
  FabricsYearEndBanner,
  FabricsYearEndOffer,
} from "../_components/fabrics_year_end_offer";
import { ServicePage } from "../_components/service_page";
import { Proof } from "../_components/verbatim";
import {
  BlackDamaskCurtain,
  IvoryDamaskCurtain,
  SewingBeads,
} from "../_components/visuals";

export const metadata = landing_metadata({
  pathname: "/rideaux-sur-mesure",
  title: "Rideaux sur mesure à Genève et Vaud, depuis 1921 | Maison Matron",
  description:
    "Vos rideaux sur mesure dans les plus beaux tissus, cousus par nos courtepointières et posés chez vous. L'atelier vient à vous, c'est offert. Visite chez vous ❊ Conseil sur vos tissus",
});

const CustomCurtains = () => (
  <ServicePage
    path="/rideaux-sur-mesure"
    banner={<FabricsYearEndBanner />}
    hero={{
      visual: <IvoryDamaskCurtain />,
      artisan: "Artisan tapissier et courtepointière",
      title: "Rideaux sur mesure",
      piece: "Vos rideaux cousus",
      material: "dans le tissu de votre choix",
    }}
    desire={{
      work: "confectionner vos rideaux",
      finish: "les poser chez vous",
    }}
    benefits={{
      title: "Vos rideaux sur mesure",
      verb: "mesurer",
      effort: "vos fenêtres sont mesurées sur place",
      finish:
        "vos rideaux sont posés chez vous, avec leurs rails et leurs tringles",
      proof: (
        <Proof by="Stephan">Tissu de qualité, finitions impeccables</Proof>
      ),
      visual: (
        <>
          <BlackDamaskCurtain />
          <SewingBeads />
        </>
      ),
    }}
    services={[
      {
        title: "Des rideaux qui tombent juste",
        artisans: "courtepointières",
        work: "cousent chaque rideau à vos mesures, dans un vrai tissu : lin, coton, chanvre, soie ou velours",
      },
    ]}
    sources={[{ kind: "fabrics" }]}
    process={{
      project: "rideaux",
      material: "Un tissu",
      subject: "vos fenêtres",
      criteria:
        "leurs mesures, et la pose qui leur convient, sur rail ou sur tringle",
      workshop: "Nos courtepointières confectionnent vos rideaux à vos mesures",
      work: "la confection",
      last_step: "La pose",
      ready: "vos rideaux sont prêts",
      appointment: "la pose",
      handover: "nous posons les rails, la tringlerie et vos rideaux",
    }}
    offer={<FabricsYearEndOffer />}
  />
);

export default CustomCurtains;
