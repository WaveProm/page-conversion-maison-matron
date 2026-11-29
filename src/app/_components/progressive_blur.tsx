import { cn } from "@/lib/utils";
import styles from "./progressive_blur.module.css";

type progressive_blur_props = { veiled?: boolean };

export const ProgressiveBlur = ({ veiled }: progressive_blur_props) => (
  <div
    aria-hidden
    className={cn(
      "pointer-events-none absolute inset-x-0 bottom-0 h-[20%] *:absolute *:inset-0",
      styles.blur,
      veiled &&
        "before:absolute before:inset-0 before:bg-linear-to-b before:from-black/0 before:to-black/45",
    )}
  >
    <div />
    <div />
    <div />
    <div />
    <div />
    <div />
    <div />
    <div />
  </div>
);
