import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type logo_grid_props = { children: ReactNode; className?: string };

export const LogoGrid = ({ children, className }: logo_grid_props) => (
  <div
    className={cn(
      "my-12 grid grid-cols-2 place-items-center gap-x-8 gap-y-10 lg:my-16 [&_img]:h-auto [&_img]:opacity-50",
      className,
    )}
  >
    {children}
  </div>
);
