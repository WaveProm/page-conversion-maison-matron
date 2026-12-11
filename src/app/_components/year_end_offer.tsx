import type { ReactNode } from "react";
import { OfferSection, OfferTitle } from "./offer_section";
import { ServiceActions } from "./service_actions";
import { ChristmasGreeting } from "./visuals";

type offer_text_props = { children: ReactNode };

const YearEndBanner = ({ children }: offer_text_props) => (
  <p className="bg-festive px-3 py-2 text-center text-[13px] leading-5 font-semibold tracking-wide text-balance text-gold sm:text-sm">
    Maison Matron vous souhaite de belles fêtes&nbsp;: {children} jusqu'au{" "}
    <span className="whitespace-nowrap">31 décembre à 23 h 59</span>
  </p>
);

const Discount = ({ children }: offer_text_props) => (
  <strong className="font-bold">{children}</strong>
);

export const FabricsYearEndBanner = () => (
  <YearEndBanner>
    <Discount>-15%</Discount> sur les tissus
  </YearEndBanner>
);

export const WoodYearEndBanner = () => (
  <YearEndBanner>
    <Discount>-10%</Discount> sur le travail du bois
  </YearEndBanner>
);

const ChristmasBackdrop = () => (
  <>
    <ChristmasGreeting />
    <div aria-hidden className="absolute inset-0 bg-ink/55" />
  </>
);

const YearEndOffer = ({ children }: offer_text_props) => (
  <OfferSection
    backdrop={<ChristmasBackdrop />}
    action={<ServiceActions tone="paper" />}
  >
    <OfferTitle>
      <span className="text-gold">
        Nous vous souhaitons de belles fêtes&nbsp;: {children}, jusqu'au jeudi
        31 décembre à 23:59
      </span>
    </OfferTitle>
  </OfferSection>
);

export const FabricsYearEndOffer = () => (
  <YearEndOffer>15&nbsp;% sur tous les tissus</YearEndOffer>
);

export const WoodYearEndOffer = () => (
  <YearEndOffer>10&nbsp;% sur le travail du bois</YearEndOffer>
);
