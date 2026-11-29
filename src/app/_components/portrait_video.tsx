import type { ReactNode } from "react";

type portrait_video_props = { children: ReactNode };

export const PortraitVideo = ({ children }: portrait_video_props) => (
  <div className="[&_video]:mx-auto [&_video]:max-h-svh [&_video]:w-auto [&_video]:max-w-full">
    {children}
  </div>
);
