import type { ReactNode } from "react";

type verbatim_props = { by: string; children: ReactNode };

export const Verbatim = ({ by, children }: verbatim_props) => (
  <>
    {"*"} « {children} » - {by}, client Maison Matron
  </>
);

export const Proof = ({ by, children }: verbatim_props) => (
  <p className="text-[15px] leading-[1.45] italic">
    <Verbatim by={by}>{children}</Verbatim>
  </p>
);
