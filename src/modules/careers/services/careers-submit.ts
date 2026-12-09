import type { JobApplicationResponse } from "../types/careers.types";

export async function submitJobApplication(
  formData: FormData
): Promise<{ ok: boolean; status: number; body: JobApplicationResponse }> {
  const response = await fetch("/api/job-applications", {
    method: "POST",
    body: formData,
  });

  const body = (await response.json().catch(() => ({}))) as JobApplicationResponse;
  return {
    ok: response.ok,
    status: response.status,
    body,
  };
}
