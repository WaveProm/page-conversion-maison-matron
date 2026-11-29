import Image from "next/image";
import type { ReactNode } from "react";
import type { service_path } from "@/lib/service_path";
import { ProgressiveBlur } from "./progressive_blur";
import { SectionTitle } from "./typography";

type service_props = {
  href: service_path;
  current: service_path;
  image: string;
  alt: string;
  children: ReactNode;
};

const Service = ({ href, current, image, alt, children }: service_props) =>
  href === current ? null : (
    <li>
      <a
        href={href}
        className="relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-ink p-5 text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 300px, 100vw"
          className="object-cover"
        />
        <ProgressiveBlur veiled />
        {children}
      </a>
    </li>
  );

type service_copy_props = { children: ReactNode };

const ServiceName = ({ children }: service_copy_props) => (
  <span className="relative block font-display text-[22px] leading-[1.2] italic lg:text-[28px]">
    {children}
  </span>
);

type services_section_props = { current: service_path };

export const ServicesSection = ({ current }: services_section_props) => (
  <section className="copy-inset">
    <div className="md:mx-auto md:w-full md:max-w-[600px] lg:max-w-[1100px]">
      <SectionTitle>Découvrez nos autres services</SectionTitle>
      <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        <Service
          href="/"
          current={current}
          image="/visuals/carte-tapissier-decorateur.jpg"
          alt="Gros plan d'un velours de Gênes à motif floral : roses et boutons rose corail, feuillage vert sombre en relief, sur fond blanc."
        >
          <ServiceName>Tapissier décorateur</ServiceName>
        </Service>
        <Service
          href="/fauteuils"
          current={current}
          image="/visuals/carte-fauteuils.jpg"
          alt="Un fauteuil Voltaire en bois sculpté, garni d'un velours bleu roi bordé de clous, posé dehors devant des vignes et un lac au coucher du soleil."
        >
          <ServiceName>Fauteuils et chaises</ServiceName>
        </Service>
        <Service
          href="/canapes"
          current={current}
          image="/visuals/carte-canapes.jpg"
          alt="Un canapé Chesterfield en cuir bordeaux patiné, capitonné, aux accoudoirs roulés bordés de clous, sur un fond de studio gris sombre."
        >
          <ServiceName>Canapés</ServiceName>
        </Service>
        <Service
          href="/restauration-meubles"
          current={current}
          image="/visuals/carte-restauration-meubles.jpg"
          alt="Une commode haute à cinq tiroirs en bois clair, marquetée d'une branche de prunier en fleurs, dans un bâti noir couronné d'une frise en damier, sur fond blanc."
        >
          <ServiceName>Restauration de meubles</ServiceName>
        </Service>
        <Service
          href="/sur-mesure"
          current={current}
          image="/visuals/carte-sur-mesure.jpg"
          alt="Un buffet bas en bois clair aux portes galbées, plaquées d'une loupe aux veines en miroir, sur fond blanc."
        >
          <ServiceName>Meubles sur mesure</ServiceName>
        </Service>
        <Service
          href="/rideaux-sur-mesure"
          current={current}
          image="/visuals/carte-rideaux-sur-mesure.jpg"
          alt="Un rideau en damas noir à grands motifs baroques champagne, drapé au sol à côté d'un chandelier argenté à cinq bougies noires allumées, devant un mur de béton brut."
        >
          <ServiceName>Rideaux sur mesure</ServiceName>
        </Service>
      </ul>
    </div>
  </section>
);
