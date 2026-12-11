import { OfferTitle } from "./offer_section";
import { ServiceActions } from "./service_actions";
import { ChristmasGreeting } from "./visuals";
import { WideVisualSection } from "./wide_visual_section";

export const FabricsYearEndBanner = () => (
  <p className="bg-festive px-3 py-2 text-center text-[13px] leading-5 font-semibold tracking-wide text-balance text-gold sm:text-sm">
    Maison Matron vous souhaite de belles fêtes&nbsp;:{" "}
    <strong className="font-bold">-15%</strong> sur les tissus jusqu'au{" "}
    <span className="whitespace-nowrap">31 décembre à 23 h 59</span>
  </p>
);

export const FabricsYearEndOffer = () => (
  <WideVisualSection
    visual={<ChristmasGreeting />}
    action={<ServiceActions tone="secondary" />}
  >
    <OfferTitle>
      Maison Matron vous souhaite de belles fêtes&nbsp;: 15&nbsp;% sur tous les
      tissus, jusqu'au jeudi 31 décembre à 23&nbsp;h&nbsp;59
    </OfferTitle>
  </WideVisualSection>
);
