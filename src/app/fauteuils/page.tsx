import { landing_metadata } from "@/lib/landing_metadata";
import {
  FabricsYearEndBanner,
  FabricsYearEndOffer,
} from "../_components/fabrics_year_end_offer";
import { PortraitVideo } from "../_components/portrait_video";
import { ServicePage } from "../_components/service_page";
import { Proof } from "../_components/verbatim";
import {
  FiveChairs,
  MaisonMatronHero,
  VoltaireOrbitalMacro,
} from "../_components/visuals";

export const metadata = landing_metadata({
  pathname: "/fauteuils",
  title:
    "Restauration de fauteuils et de chaises à Genève et Vaud, depuis 1921 | Maison Matron",
  description:
    "Vos fauteuils et vos chaises restaurés, regarnis et habillés des plus beaux tissus par nos tapissiers. L'atelier vient à vous, c'est offert. Visite chez vous ❊ Conseil sur vos tissus",
});

const ArmchairsAndChairs = () => (
  <ServicePage
    path="/fauteuils"
    banner={<FabricsYearEndBanner />}
    hero={{
      visual: <MaisonMatronHero />,
      artisan: "Artisan tapissier et ébéniste",
      title: "Restauration de fauteuils et de chaises",
      piece: "Vos fauteuils et vos chaises regarnis",
      material: "dans le tissu de votre choix",
    }}
    desire={{
      work: "s'occuper du transport",
      finish: "restaurer vos fauteuils et vos chaises",
    }}
    benefits={{
      title: "Vos fauteuils et vos chaises refaits",
      verb: "porter",
      effort: "vos fauteuils et vos chaises sont emportés à l'atelier",
      finish: "vos fauteuils et vos chaises sont remis en place chez vous",
      proof: (
        <Proof by="Stephan">
          Nous avons remis 6 chaises de salon pour mettre une nouvelle
          tapisserie et sommes très satisfaits du résultat.
        </Proof>
      ),
      visual: (
        <PortraitVideo>
          <VoltaireOrbitalMacro />
        </PortraitVideo>
      ),
    }}
    services={[
      {
        title: "Des assises regarnies",
        artisans: "tapissiers",
        work: "restaurent et regarnissent chaque fauteuil et chaque chaise, du Voltaire au Louis XV",
      },
    ]}
    sources={[
      { kind: "chairmaker", visual: <FiveChairs /> },
      { kind: "fabrics" },
    ]}
    process={{
      project: "fauteuils ou de chaises",
      material: "Un tissu",
      subject: "vos fauteuils et vos chaises",
      criteria:
        "leur état, leur garnissage, et la restauration qui leur convient",
      workshop:
        "Nous emportons vos fauteuils et vos chaises à l'atelier, où nos tapissiers les restaurent",
      work: "la restauration",
      last_step: "Le retour",
      ready: "vos fauteuils et vos chaises sont prêts",
      appointment: "leur retour",
      handover:
        "nous ramenons vos fauteuils et vos chaises et les remettons en place",
      proof: (
        <Proof by="Isabelle" customer="cliente">
          Très satisfaite du relooking de mon fauteuil. Il “trône” dans notre
          salon.
        </Proof>
      ),
    }}
    offer={<FabricsYearEndOffer />}
  />
);

export default ArmchairsAndChairs;
