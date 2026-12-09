import type { ContactEnquiryFormInput } from "@/lib/validations";
import type { EnquirySubmissionResponse } from "../types/contact.types";

export async function submitEnquiry(
  payload: ContactEnquiryFormInput
): Promise<{ ok: boolean; status: number; body: EnquirySubmissionResponse }> {
  const response = await fetch("/api/enquiries", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const body = (await response.json().catch(() => ({}))) as EnquirySubmissionResponse;
  return {
    ok: response.ok,
    status: response.status,
    body,
  };
}
