import { landing_metadata } from "@/lib/landing_metadata";
import {
  FabricsYearEndBanner,
  FabricsYearEndOffer,
} from "./_components/fabrics_year_end_offer";
import { ServicePage } from "./_components/service_page";
import { Proof } from "./_components/verbatim";
import {
  ClubArmchair,
  FiveChairs,
  MaisonMatronHero,
} from "./_components/visuals";

export const metadata = landing_metadata({
  pathname: "/",
  title: "Tapissier décorateur à Genève et Vaud, depuis 1921 | Maison Matron",
  description:
    "Vos fauteuils, canapés, meubles et rideaux restaurés et confectionnés par nos tapissiers et nos ébénistes. L'atelier vient à vous, c'est offert. Visite chez vous ❊ Conseil sur vos tissus",
});

const UpholsteryDecorator = () => (
  <ServicePage
    path="/"
    banner={<FabricsYearEndBanner />}
    asks_project
    hero={{
      visual: <MaisonMatronHero />,
      artisan: "Artisan tapissier et ébéniste",
      title: "Tapissier décorateur",
    }}
    desire={{
      work: "refaire vos fauteuils, vos canapés ou vos meubles",
      finish: "confectionner vos rideaux",
    }}
    benefits={{
      title: "Votre intérieur refait",
      verb: "porter",
      effort: "vos meubles sont emportés à l'atelier",
      finish: "vos meubles sont remis en place et vos rideaux posés chez vous",
      proof: (
        <Proof by="Santiago">
          Très bon service, bonne écoute du client, […] livraison conforme aux
          attentes et travail très propre.
        </Proof>
      ),
      visual: <ClubArmchair />,
    }}
    sources={[
      { kind: "chairmaker", visual: <FiveChairs /> },
      { kind: "fabrics" },
    ]}
    process={{
      project: "décoration",
      material: "Un tissu, un cuir ou un bois",
      subject: "votre intérieur",
      criteria: "vos meubles, vos fenêtres, et le travail qui leur convient",
      workshop:
        "Nos tapissiers, nos ébénistes et nos courtepointières réalisent votre projet à l'atelier",
      work: "la réalisation",
      last_step: "Le retour et la pose",
      ready: "votre projet est prêt",
      appointment: "son retour",
      handover:
        "nous ramenons vos meubles, posons vos rideaux et remettons tout en place",
    }}
    offer={<FabricsYearEndOffer />}
  />
);

export default UpholsteryDecorator;
