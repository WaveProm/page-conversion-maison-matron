"use server";

import { redirect } from "next/navigation";
import { page_key } from "@/lib/gads/origin_rule";
import { deliver_to_ghl } from "@/lib/ghl/deliver";
import { send_confirmation } from "@/lib/mail/send";
import { capture } from "@/lib/meta_capi/capture";
import { lead_submission_allowed } from "@/lib/rate_limit/submission_limit";
import { dispatch_to_whatsapp } from "@/lib/whatsapp_dispatch/dispatch";
import { valid_lead } from "./_lib/lead";
import { source_page_of } from "./_lib/source_page";

export const submit_lead = async (
  form_data: FormData,
): Promise<{ status: "failed" }> => {
  if (!valid_lead(form_data)) return { status: "failed" };
  if (!(await lead_submission_allowed())) return { status: "failed" };
  const source_page = source_page_of(form_data);
  form_data.set(page_key, source_page);
  const dispatch = dispatch_to_whatsapp(form_data, source_page);
  await capture("Lead", form_data);
  deliver_to_ghl(form_data);
  const confirmation = await send_confirmation(form_data, source_page);
  await dispatch;
  if (!confirmation.ok && confirmation.code !== "disabled")
    return { status: "failed" };
  redirect("/confirmation");
};
