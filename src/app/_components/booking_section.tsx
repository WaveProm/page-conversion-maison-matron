import type { ReactNode } from "react";
import { page_key } from "@/lib/gads/origin_rule";
import { Field } from "./field";
import { LeadSheet } from "./lead_sheet";

type booking_section_props = { source_page: string; children: ReactNode };

export const BookingSection = ({
  source_page,
  children,
}: booking_section_props) => (
  <LeadSheet id="booking" title={children} send="Je réserve ma visite">
    <input type="hidden" name={page_key} value={source_page} />
    <Field name="given-name" label="Votre prénom" />
    <Field name="family-name" label="Votre nom de famille" />
    <Field name="tel" label="Votre numéro de téléphone" />
    <Field name="email" label="Votre email" />
    <Field name="postal-code" label="Votre code postal" />
    <Field
      name="freetext"
      label="Votre projet, en quelques mots"
      className="col-span-full mt-3"
    />
  </LeadSheet>
);
