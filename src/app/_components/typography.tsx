import type { ReactNode } from "react";
import type { sitelink_anchor } from "@/lib/sitelink_anchor";

type typography_props = { children: ReactNode };

type section_title_props = typography_props & { id?: sitelink_anchor };

export const SectionTitle = ({ children, id }: section_title_props) => (
  <h2
    id={id}
    className="font-display text-[30px] leading-[1.1] italic lg:text-[36px]"
  >
    {children}
  </h2>
);

export const SectionSubtitle = ({ children }: typography_props) => (
  <p className="font-display text-[22px] leading-[1.2] italic lg:text-[28px]">
    {children}
  </p>
);

export const Caption = ({ children }: typography_props) => (
  <figcaption className="mx-(--copy-margin) mt-2 px-(--copy-padding) font-display text-base leading-none text-sheet-ink italic md:mx-0 md:px-0">
    {children}
  </figcaption>
);

export const Quote = ({ children }: typography_props) => (
  <p className="text-[17px] leading-[1.45]">{children}</p>
);

export const Reviewer = ({ children }: typography_props) => (
  <figcaption className="mt-4 font-display text-[17px] leading-[1.45] italic">
    {children}
  </figcaption>
);
