import { Fragment, type ReactNode } from "react";
import { page_name_of } from "@/lib/gads/origin_rule";
import type { service_path } from "@/lib/service_path";
import { structured_data_json } from "@/lib/structured_data";
import { capitalized } from "@/lib/utils";
import { BookingSection } from "./booking_section";
import { BulletList } from "./bullet_list";
import { CallToActionDetail } from "./call_to_action";
import { CenteredSection } from "./centered_section";
import { ExpertiseActions } from "./expertise_actions";
import { FabricsSection } from "./fabrics_section";
import { Footer } from "./footer";
import { HeritageSection } from "./heritage_section";
import {
  Hero,
  HeroClose,
  HeroFigures,
  HeroOvertitle,
  HeroQuote,
  HeroTitle,
} from "./hero";
import { OfferSection, OfferTitle } from "./offer_section";
import { ReviewsSection } from "./reviews_section";
import { SectionSeparator } from "./section_separator";
import { ServicesSection } from "./services_section";
import { SectionSubtitle, SectionTitle } from "./typography";
import { Proof, Verbatim } from "./verbatim";
import { VisualSection } from "./visual_section";
import { CurtainWrappedGifts, RedTreePrint } from "./visuals";
import { Watermarked } from "./watermarked";

type actions_props = { tone: "paper" | "secondary" };

const Actions = ({ tone }: actions_props) => (
  <ExpertiseActions tone={tone}>
    <CallToActionDetail>Zéro engagement</CallToActionDetail>
  </ExpertiseActions>
);

type service_block = {
  title: string;
  artisans: string;
  work: string;
};

type source =
  | { kind: "fabrics"; visual?: ReactNode; materials?: string }
  | { kind: "chairmaker"; visual: ReactNode; title?: string };

type service_page_props = {
  path: service_path;
  asks_project?: boolean;
  hero: {
    visual?: ReactNode;
    artisan: string;
    title: string;
    piece?: string;
    material?: string;
  };
  desire: { work: string; finish: string };
  benefits: {
    title: string;
    verb: string;
    effort: string;
    finish: string;
    proof?: ReactNode;
    visual: ReactNode;
  };
  services?: service_block[];
  sources: source[];
  process: {
    anchor?: string;
    project: string;
    material: string;
    subject: string;
    criteria: string;
    workshop: string;
    work: string;
    duration?: string;
    last_step: string;
    ready: string;
    appointment: string;
    handover: string;
    proof?: ReactNode;
  };
  offer: { discount: string; visual?: ReactNode };
};

export const ServicePage = ({
  path,
  asks_project,
  hero,
  desire,
  benefits,
  sources,
  process,
  offer,
}: service_page_props) => {
  const paper_actions = <Actions tone="paper" />;
  const actions = <Actions tone="secondary" />;

  return (
    <main className="max-md:[--copy-margin:0px] max-md:[--copy-padding:0.75rem]">
      <Hero video={hero.visual}>
        <HeroOvertitle>{hero.artisan} depuis 4 générations</HeroOvertitle>
        <HeroTitle>{hero.title} à Genève et Vaud, depuis 1921</HeroTitle>
        <HeroFigures />
        <HeroClose>
          <HeroQuote>
            <Verbatim by="Jean-Philippe">
              Nous recommandons à 200&nbsp;% cette entreprise familiale.
            </Verbatim>
          </HeroQuote>
          {paper_actions}
        </HeroClose>
      </Hero>

      <Watermarked contrasted>
        <div className="page-width flex flex-col gap-24 py-12 lg:gap-32 lg:py-16 [&_:is(p,li):not(.font-display)]:text-gray-600">
          {asks_project && (
            <>
              <ServicesSection current={path}>
                <SectionTitle id="services">
                  Quel est votre projet&nbsp;?
                </SectionTitle>
              </ServicesSection>

              <SectionSeparator />
            </>
          )}

          <CenteredSection>
            <SectionTitle>
              Vous cherchez un artisan local pour vous conseiller lors d'une
              visite offerte, {desire.work} et {desire.finish}&nbsp;?
              <br />
              <br />
              Vous êtes bien tombé.
            </SectionTitle>
          </CenteredSection>

          <SectionSeparator />

          <HeritageSection
            proof={
              <Proof by="Jean-Philippe">
                Ce travail de qualité, chose rare de nos jours.
              </Proof>
            }
            action={actions}
          />

          <SectionSeparator />

          <VisualSection visual={{ stacked: benefits.visual }} action={actions}>
            <SectionTitle>
              {benefits.title}, sans vous occuper de rien.
            </SectionTitle>
            {benefits.proof && (
              <>
                {benefits.proof}
                <hr className="my-8 border-gray-300" />
              </>
            )}
            <BulletList>
              <li>
                Vous n'avez pas à vous déplacer&nbsp;: vous choisissez tout chez
                vous.
              </li>
              <li>
                Vous n'avez rien à {benefits.verb}&nbsp;: {benefits.effort}.
              </li>
              <li>Vous n'avez rien à installer&nbsp;: {benefits.finish}.</li>
            </BulletList>
          </VisualSection>

          {sources.map((source) => (
            <Fragment key={source.kind}>
              <SectionSeparator />
              {source.kind === "fabrics" ? (
                <FabricsSection visual={source.visual} action={actions} on_band>
                  <SectionTitle>
                    Profitez de milliers de {source.materials ?? "tissus"}
                  </SectionTitle>
                  <Proof by="Anne-Claude">
                    Une superbe sélection de tissus
                  </Proof>
                  <p>Nos collections voyagent avec nous jusqu'à chez vous.</p>
                  <p>Ce que vous voulez, nous l'avons.</p>
                </FabricsSection>
              ) : (
                <VisualSection
                  visual={{ stacked: source.visual }}
                  action={actions}
                >
                  <SectionTitle>
                    {source.title ?? "Profitez du dernier chaisier de Suisse"}
                  </SectionTitle>
                  <p>Nous travaillons avec lui pour chacune de vos chaises.</p>
                  <p>Il les assemble à l'ancienne, dans des bois de Suisse.</p>
                </VisualSection>
              )}
            </Fragment>
          ))}

          <SectionSeparator />

          <div id={process.anchor}>
            <VisualSection action={actions}>
              <SectionTitle id="processus">
                L'atelier vient à vous, et c'est offert
              </SectionTitle>
              <div className="space-y-4 pt-4">
                <SectionSubtitle>1. La visite chez vous</SectionSubtitle>
                <p>
                  Quel que soit votre projet de {process.project}, nous venons
                  d'abord en discuter avec vous.
                </p>
              </div>
              <div className="space-y-4 pt-4">
                <SectionSubtitle>
                  2. Vous choisissez, nous discutons du projet
                </SectionSubtitle>
                <p>
                  {process.material} doit être vu, touché et jugé sur place,
                  dans votre intérieur.
                </p>
                <p>
                  Nous étudions {process.subject}&nbsp;: {process.criteria}.
                </p>
              </div>
              <div className="space-y-4 pt-4">
                <SectionSubtitle>
                  3. {capitalized(process.work)} à l'atelier
                </SectionSubtitle>
                <p>
                  {process.workshop}, nous vous tenons informé durant tout le
                  processus.
                </p>
                {process.duration && (
                  <p>
                    Comptez {process.duration} selon le projet&nbsp;: le temps
                    d'un travail fait à la main.
                  </p>
                )}
              </div>
              <div className="space-y-4 pt-4">
                <SectionSubtitle>
                  4. {process.last_step} chez vous
                </SectionSubtitle>
                <p>
                  Lorsque {process.ready}, nous fixons avec vous le jour et
                  l'heure de {process.appointment}.
                </p>
                <p>Enfin, {process.handover}&nbsp;:</p>
                <SectionSubtitle>
                  Votre pièce unique, à votre image, est enfin chez vous.
                </SectionSubtitle>
                {process.proof}
              </div>
            </VisualSection>
          </div>

          <SectionSeparator />

          <OfferSection
            video={offer.visual ?? <CurtainWrappedGifts />}
            action={paper_actions}
          >
            <OfferTitle>
              Black Week&nbsp;: {offer.discount}, jusqu'au dimanche 6 décembre à
              23&nbsp;h&nbsp;59
            </OfferTitle>
          </OfferSection>

          <SectionSeparator />

          <ReviewsSection>
            <SectionTitle id="avis">
              Un travail parfait et une famille à votre écoute, 4,7 étoiles sur
              Google.
            </SectionTitle>
          </ReviewsSection>

          <SectionSeparator />

          <BookingSection source_page={page_name_of(path)}>
            <div className="space-y-4">
              <SectionTitle id="contact">
                Faites-vous plaisir, c'est sans engagement
              </SectionTitle>
              <Proof by="Annick" customer="cliente">
                N'hésitez pas et prenez rapidement contact avec eux.
              </Proof>
            </div>
          </BookingSection>

          {!asks_project && (
            <>
              <SectionSeparator />

              <ServicesSection current={path}>
                <SectionTitle id="services">
                  Découvrez nos autres services
                </SectionTitle>
              </ServicesSection>
            </>
          )}
        </div>
        <Footer backdrop={<RedTreePrint />} />
      </Watermarked>
      <script type="application/ld+json">{structured_data_json}</script>
    </main>
  );
};
