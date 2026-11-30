import type { ReactNode } from "react";

type banner_props = { children: ReactNode };

const BlackWeekBanner = ({ children }: banner_props) => (
  <p className="bg-ink px-3 py-2 text-center text-[13px] leading-5 font-semibold tracking-wide whitespace-nowrap text-paper sm:text-sm">
    {children}
  </p>
);

const Discount = ({ children }: banner_props) => (
  <strong className="font-bold text-offer">{children}</strong>
);

export const FabricsBlackWeekBanner = () => (
  <BlackWeekBanner>
    BLACK WEEK&nbsp;: <Discount>-15%</Discount> sur les tissus
  </BlackWeekBanner>
);

export const WoodBlackWeekBanner = () => (
  <BlackWeekBanner>
    BLACK WEEK&nbsp;: <Discount>-10%</Discount> sur le travail du bois
  </BlackWeekBanner>
);
