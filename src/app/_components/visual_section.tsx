import type { ReactNode } from "react";
import { CenteredSection } from "./centered_section";
import { SideVisualSection } from "./side_visual_section";
import { WideVisualSection } from "./wide_visual_section";

export type placed_visual =
  | { stacked: ReactNode; side?: never }
  | { side: ReactNode; stacked?: never };

type visual_section_props = {
  visual?: placed_visual;
  action: ReactNode;
  children: ReactNode;
};

export const VisualSection = ({
  visual,
  action,
  children,
}: visual_section_props) => {
  if (visual === undefined)
    return (
      <CenteredSection>
        {children}
        <div className="mt-8 lg:mt-12">{action}</div>
      </CenteredSection>
    );
  if (visual.side !== undefined)
    return (
      <SideVisualSection visual={visual.side} action={action}>
        {children}
      </SideVisualSection>
    );
  return (
    <WideVisualSection visual={visual.stacked} action={action}>
      {children}
    </WideVisualSection>
  );
};
