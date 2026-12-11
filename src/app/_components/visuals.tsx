import Image from "next/image";
import { AutoplayVideo } from "@/components/autoplay_video";
import five_chairs from "../../../public/visuals/5-chaises.jpg";
import lion_head_sofa from "../../../public/visuals/canape-lions.jpg";
import club_armchair from "../../../public/visuals/club-armchair.jpg";
import carpenter_poster from "../../../public/visuals/ebeniste-atelier-poster.jpg";
import christmas_greeting from "../../../public/visuals/joyeux-noel-maison-matron.png";
import louis_philippe_sofa from "../../../public/visuals/louis-philippe.jpg";
import reel_poster from "../../../public/visuals/maison-matron-reel-poster.jpg";
import sewing_beads_poster from "../../../public/visuals/sewing-beads-poster.jpg";
import genoa_velvet from "../../../public/visuals/velours-gene.jpg";
import voltaire_poster from "../../../public/visuals/voltaire-orbital-macro-poster.jpg";
import { CrossfadeCycle } from "./crossfade_cycle";

export const MaisonMatronHero = () => (
  <AutoplayVideo
    src="/video/maison-matron-hero.mp4"
    poster="/video/maison-matron-hero-poster.avif"
    cover
    eager
  />
);

export const IvoryDamaskCurtain = () => (
  <Image
    src="/visuals/rideau-damas-ivoire.jpg"
    alt="Un rideau en damas ivoire à motifs floraux dorés, tombant en plis profonds et drapé au sol, à côté d'une potiche en porcelaine blanche et or, devant un mur beige à moulures."
    fill
    preload
    sizes="100vw"
    className="object-cover"
  />
);

export const MarquetryChest = () => (
  <Image
    src="/visuals/commode-marqueterie.jpg"
    alt="Une commode haute à cinq tiroirs en bois clair, marquetée d'une branche de prunier en fleurs qui monte d'un tiroir à l'autre, dans un bâti noir couronné d'une frise en damier, sur fond blanc."
    fill
    preload
    sizes="(orientation: portrait) 180vh, 100vw"
    className="object-cover"
  />
);

export const BurlSideboard = () => (
  <Image
    src="/visuals/buffet-loupe.jpg"
    alt="Un buffet bas en bois clair à quatre portes galbées, plaquées d'une loupe aux veines en miroir, sur quatre pieds cylindriques, sur fond blanc."
    fill
    preload
    sizes="(orientation: portrait) 180vh, 100vw"
    className="object-cover"
  />
);

export const SunlightThroughBlinds = () => (
  <AutoplayVideo
    src="/video/stores-sur-mesure-hero.mp4"
    poster="/video/stores-sur-mesure-hero-poster.avif"
    cover
    eager
  />
);

export const TuftedLeatherSalon = () => (
  <AutoplayVideo
    src="/video/canapes-hero.mp4"
    poster="/video/canapes-hero-poster.avif"
    cover
    eager
  />
);

export const FiveChairs = () => (
  <figure>
    <Image
      src={five_chairs}
      alt="Une petite chaise laquée blanc au dossier enroulé et quatre chaises traîneau en bois, garnies d'un même tissu bleu à motif de cercles, sur fond blanc."
      sizes="100vw"
    />
  </figure>
);

export const MaisonMatronReel = () => (
  <figure>
    <AutoplayVideo
      src="/visuals/maison-matron-reel.mp4"
      poster={reel_poster}
      label="Des chaises en bois garnies d'un tissu bleu, puis un velours rouge à motifs floraux, sous le logo Maison Matron 1921 ; une femme en tailleur blanc assise dans un fauteuil club, avec la phrase « La Haute Couture, pour vos meubles. » ; le logo Maison Matron sur fond noir."
    />
  </figure>
);

export const ChristmasGreeting = () => (
  <Image
    src={christmas_greeting}
    alt="Sur un fond rouge vif constellé de points blancs comme une neige qui tombe, une jeune femme blonde aux yeux clos, un collier de perles au cou, serre contre sa joue un tissu damassé ivoire et or ; le logo Maison Matron 1921 en bas, au centre."
    fill
    sizes="(orientation: portrait) 180vh, 100vw"
    className="object-cover"
  />
);

export const GenoaVelvet = () => (
  <figure>
    <Image
      src={genoa_velvet}
      alt="Gros plan d'un velours de Gênes à motif floral : roses et boutons rose corail, feuillage vert sombre en relief, sur fond blanc."
      sizes="100vw"
    />
  </figure>
);

export const RedTreePrint = () => (
  <Image
    src="/visuals/tissu-arbres-rouge.jpg"
    alt="Gros plan d'un tissu imprimé sur fond rouge vif : deux grands arbres aux troncs blancs étirés en volutes, feuillages blancs et orange, coraux bleu outremer et bleu ciel."
    fill
    sizes="100vw"
    className="object-cover"
  />
);

export const BlackFloralPrint = () => (
  <figure>
    <Image
      src="/visuals/tissu-fleurs-fond-noir.jpg"
      width={2160}
      height={2700}
      alt="Gros plan d'un tissu imprimé sur fond noir : fleurs stylisées rose vif et rouges, feuilles de ginkgo crème, corolles turquoise et bleu ciel, pompons jaunes et fleurs orange, reliées par de fins traits bleu clair."
      sizes="(min-width: 1024px) 50vw, 100vw"
    />
  </figure>
);

export const TeakSideboard = () => (
  <figure>
    <Image
      src="/visuals/buffet.jpg"
      width={3000}
      height={2000}
      alt="Enfilade en teck, trois tiroirs à gauche et deux portes à droite aux poignées taillées dans le bois, sur quatre pieds fuselés, sur fond blanc."
      sizes="100vw"
    />
  </figure>
);

export const WalnutSecretary = () => (
  <figure>
    <Image
      src="/visuals/armoire.jpg"
      width={2160}
      height={2700}
      alt="Secrétaire ancien en noyer aux veines flammées, un tiroir au-dessus de l'abattant et trois en dessous, boutons de laiton et pieds boule, sur fond blanc."
      sizes="(min-width: 1024px) 50vw, 100vw"
    />
  </figure>
);

export const LouisPhilippeSofa = () => (
  <figure>
    <Image
      src={louis_philippe_sofa}
      alt="Canapé Louis-Philippe en bois sculpté, dossier couronné d'une palmette et accoudoirs en volute, garni d'un tissu ivoire à rayures bordeaux et petits bouquets de fleurs, sur fond blanc."
      sizes="100vw"
    />
  </figure>
);

export const LionHeadSofa = () => (
  <figure>
    <Image
      src={lion_head_sofa}
      alt="Canapé en bois sombre aux accoudoirs roulés terminés par des têtes de lion sculptées, garni d'un tissu orangé à fines rayures crème, sur fond blanc."
      sizes="100vw"
    />
  </figure>
);

export const OxbloodChesterfield = () => (
  <figure>
    <Image
      src="/visuals/canape-chesterfield-cuir.jpg"
      width={2752}
      height={1536}
      alt="Canapé Chesterfield en cuir bordeaux patiné, capitonné sur le dossier, l'assise et la façade, aux accoudoirs roulés bordés de clous, sur un fond de studio gris sombre."
      sizes="100vw"
    />
  </figure>
);

export const VoltaireOrbitalMacro = () => (
  <figure>
    <AutoplayVideo
      src="/visuals/voltaire-orbital-macro.mp4"
      poster={voltaire_poster}
      label="Un fauteuil Voltaire en bois clair, garni d'un tissu gris à feuillage de velours jaune d'or, puis un gros plan de ce tissu."
    />
  </figure>
);

export const ClubArmchair = () => (
  <figure>
    <Image
      src={club_armchair}
      alt="Une femme en tailleur blanc et bottines noires, assise jambes croisées dans un fauteuil club blanc aux accotoirs de bois sombre bordés de clous, sur fond blanc."
      sizes="100vw"
    />
  </figure>
);

export const VenetianBlindsThroughTheDay = () => (
  <CrossfadeCycle
    sources={[
      "/visuals/stores-venitiens-salon-jour.jpg",
      "/visuals/stores-venitiens-salon-soir.jpg",
    ]}
    still={0}
    width={3472}
    height={2304}
    alt="Un salon aux murs clairs, un canapé en velours bordeaux et une table basse en marbre noir devant une rangée de stores vénitiens en bois foncé, lames fermées : le jour, la lumière passe entre les lames et s'étire au sol ; le soir, les stores luisent d'une lumière chaude."
    sizes="100vw"
  />
);

export const BlackDamaskCurtain = () => (
  <figure>
    <Image
      src="/visuals/rideau-damas-noir.jpg"
      width={2752}
      height={1536}
      alt="Un rideau en damas noir à grands motifs baroques champagne, tombant en plis profonds et drapé sur un bloc de béton où se dresse un chandelier argenté à cinq bougies noires allumées, devant un mur de béton brut."
      sizes="100vw"
    />
  </figure>
);

export const CurtainWrappedGifts = () => (
  <AutoplayVideo
    src="/video/curtain-wrapped-gifts.mp4"
    poster="/video/curtain-wrapped-gifts-poster.jpg"
    cover
  />
);

export const SewingBeads = () => (
  <figure>
    <AutoplayVideo
      src="/visuals/sewing-beads.mp4"
      poster={sewing_beads_poster}
      label="Gros plan des mains d'une couturière qui coud, à l'aiguille, des perles et des paillettes sur un tissu gris."
    />
  </figure>
);

export const CarpenterAtWork = () => (
  <figure>
    <AutoplayVideo
      src="/visuals/ebeniste-atelier.mp4"
      poster={carpenter_poster}
      label="Dans la pénombre d'un atelier, la main d'un ébéniste, à contre-jour devant une fenêtre, travaille le bois d'un grand cadre cintré posé sur l'établi."
    />
  </figure>
);

export const ScissorsThroughLeather = () => (
  <AutoplayVideo
    src="/video/ciseaux-cuir.mp4"
    poster="/video/ciseaux-cuir-poster.jpg"
    cover
  />
);
