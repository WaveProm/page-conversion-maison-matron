import type { ReactNode } from "react";
import { OfferSection, OfferTitle } from "./offer_section";
import { ServiceActions } from "./service_actions";
import { CurtainWrappedGifts } from "./visuals";

type banner_props = { children: ReactNode };

const BlackWeekBanner = ({ children }: banner_props) => (
  <p className="bg-ink px-3 py-2 text-center text-[13px] leading-5 font-semibold tracking-wide whitespace-nowrap text-paper sm:text-sm">
    {children}
  </p>
);

const Discount = ({ children }: banner_props) => (
  <strong className="font-bold text-offer">{children}</strong>
);

export const WoodBlackWeekBanner = () => (
  <BlackWeekBanner>
    BLACK WEEK&nbsp;: <Discount>-10%</Discount> sur le travail du bois
  </BlackWeekBanner>
);

const GiftsBackdrop = () => (
  <>
    <CurtainWrappedGifts />
    <div aria-hidden className="absolute inset-0 bg-ink/40" />
  </>
);

export const WoodBlackWeekOffer = () => (
  <OfferSection
    backdrop={<GiftsBackdrop />}
    action={<ServiceActions tone="paper" />}
  >
    <OfferTitle>
      Black Week&nbsp;: 10&nbsp;% sur le travail du bois, jusqu'au dimanche 6
      décembre à 23&nbsp;h&nbsp;59
    </OfferTitle>
  </OfferSection>
);
