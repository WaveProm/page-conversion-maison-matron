import type { ReactNode } from "react";

type verbatim_props = {
  by: string;
  customer?: "client" | "cliente";
  children: ReactNode;
};

export const Verbatim = ({
  by,
  customer = "client",
  children,
}: verbatim_props) => (
  <>
    « {children} » - {by}, {customer} Maison Matron
  </>
);

export const Proof = ({ by, customer, children }: verbatim_props) => (
  <p className="text-[15px] leading-[1.45] italic">
    <Verbatim by={by} customer={customer}>
      {children}
    </Verbatim>
  </p>
);
