import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import logo from "../../../public/brand/maison-matron-logo-complete.svg";

type footer_props = { backdrop?: ReactNode };

export const Footer = ({ backdrop }: footer_props) => (
  <footer
    className={cn(
      "page-width flex flex-col gap-4 py-12 md:items-center lg:py-16",
      backdrop &&
        "relative isolate aspect-[4/5] justify-center overflow-hidden md:aspect-[3/2] md:w-[calc(100%-32px)]",
    )}
  >
    {backdrop && (
      <div className="absolute inset-0 -z-10">
        {backdrop}
        <div aria-hidden className="absolute inset-0 bg-ink/60" />
      </div>
    )}
    <Image
      src={logo}
      alt="Maison Matron, 1921"
      className={cn(
        "block h-auto w-full max-w-full md:w-[200px]",
        backdrop && "brightness-0 invert",
      )}
    />
    <address
      className={cn(
        "copy-inset text-center text-gray-600 not-italic",
        backdrop && "text-paper",
      )}
    >
      <a
        href="https://www.google.com/maps/search/?api=1&query=Maison%20Matron%2C%20Route%20de%20Gilly%2015%2C%201183%20Bursins"
        target="_blank"
        rel="noopener noreferrer"
      >
        Route de Gilly 15
        <br />
        1183 Bursins
      </a>
    </address>
    <a
      href="/mlcp"
      className={cn(
        "copy-inset text-center text-xs text-gray-500",
        backdrop && "text-paper",
      )}
    >
      Mentions légales et confidentialité
    </a>
  </footer>
);
