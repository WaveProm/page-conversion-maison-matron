import { landing_metadata } from "@/lib/landing_metadata";
import { ServicePage } from "../_components/service_page";
import { Proof } from "../_components/verbatim";
import {
  CarpenterAtWork,
  FiveChairs,
  LouisPhilippeSofa,
  MarquetryChest,
} from "../_components/visuals";
import {
  WoodBlackWeekBanner,
  WoodBlackWeekOffer,
} from "../_components/wood_black_week_offer";

export const metadata = landing_metadata({
  pathname: "/restauration-meubles",
  title:
    "Restauration de meubles anciens à Genève et Vaud, depuis 1921 | Maison Matron",
  description:
    "Vos meubles anciens réparés et restaurés par nos ébénistes, prêts à passer à vos enfants. L'atelier vient à vous, c'est offert. Visite chez vous ❊ Conseil sur votre meuble",
});

const FurnitureRestoration = () => (
  <ServicePage
    path="/restauration-meubles"
    banner={<WoodBlackWeekBanner />}
    hero={{
      visual: <MarquetryChest />,
      artisan: "Artisan ébéniste",
      title: "Restauration de meubles anciens",
      piece: "Votre meuble ancien restauré",
      material: "selon l'état de son bois",
    }}
    desire={{
      work: "restaurer votre meuble ancien",
      finish: "s'occuper du transport",
    }}
    benefits={{
      title: "Votre meuble ancien restauré",
      verb: "porter",
      effort: "votre meuble est emporté à l'atelier",
      finish: "votre meuble est remis en place chez vous",
      proof: (
        <Proof by="Sebastien">
          Ils ont littéralement sauvé notre enfilade en teck qui avait subi des
          dommages liés à une infiltration.
        </Proof>
      ),
      visual: (
        <>
          <LouisPhilippeSofa />
          <CarpenterAtWork />
        </>
      ),
    }}
    services={[
      {
        title: "Des meubles anciens solides, et beaux à nouveau",
        artisans: "ébénistes",
        work: "réparent et restaurent chaque meuble ancien, jusqu'au traitement du bois",
      },
    ]}
    sources={[{ kind: "chairmaker", visual: <FiveChairs /> }]}
    process={{
      project: "meuble ancien",
      material: "Un meuble ancien",
      subject: "votre meuble",
      criteria: "son bois, son état, et la restauration qui lui convient",
      workshop:
        "Nous emportons votre meuble à l'atelier, où nos ébénistes le restaurent",
      work: "la restauration",
      last_step: "Le retour",
      ready: "votre meuble est prêt",
      appointment: "son retour",
      handover: "nous ramenons votre meuble et le remettons en place",
    }}
    offer={<WoodBlackWeekOffer />}
  />
);

export default FurnitureRestoration;
