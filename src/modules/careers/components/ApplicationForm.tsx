"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, FileUp, Loader2, Mail } from "lucide-react";
import {
  validateJobApplicationForm,
  type JobApplicationFormInput,
} from "@/lib/validations";
import { formatBytes } from "@/utils/format";
import type { JobItem } from "../types/careers.types";
import { submitJobApplication } from "../services/careers-submit";
import styles from "../styles/Careers.module.css";

export function ApplicationSuccess({
  applicantName,
  referenceId,
  onReset,
}: {
  applicantName: string;
  referenceId: string;
  onReset: () => void;
}) {
  return (
    <div
      role="status"
      className="rounded-xl border border-[#8bc34a]/45 bg-[#f1f5ef] p-8 text-center"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#08291a] text-[#8bc34a]">
        <CheckCircle2 className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-display text-2xl font-semibold text-[#08291a]">
        Application Received
      </h3>
      <p className="mt-2 text-sm text-[#464844]">
        Thank you, {applicantName}. Your resume and application have been securely stored for recruitment review.
      </p>
      <p className="mt-3 font-mono text-xs text-[#558b2f]">Reference ID: {referenceId}</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-md bg-[#08291a] px-5 py-2.5 text-sm font-semibold text-[#f9faf8] transition hover:bg-[#8bc34a] hover:text-[#08291a]"
      >
        Submit Another Application
      </button>
    </div>
  );
}

export function ApplicationForm({
  jobs,
  selectedJobDocumentId,
}: {
  jobs: JobItem[];
  selectedJobDocumentId: string;
}) {
  const [values, setValues] = useState<JobApplicationFormInput>({
    fullName: "",
    email: "",
    phone: "",
    jobDocumentId: selectedJobDocumentId,
    coverLetter: "",
    resume: null,
  });
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof JobApplicationFormInput, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const buildMailtoHref = () => {
    const jobTitle =
      jobs.find((j) => j.documentId === values.jobDocumentId)?.title ||
      "Career Application";
    const bodyText = [
      `Role: ${jobTitle}`,
      `Name: ${values.fullName}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      "",
      values.coverLetter || "Please find my resume attached.",
    ].join("\n");
    return `mailto:contact@sarveshenergy.in?subject=${encodeURIComponent(
      `Application: ${jobTitle}`
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setFallbackMailto(null);

    const errors = validateJobApplicationForm(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("fullName", values.fullName.trim());
      formData.append("email", values.email.trim());
      formData.append("phone", values.phone.trim());
      formData.append("jobDocumentId", values.jobDocumentId);
      formData.append("coverLetter", values.coverLetter.trim());
      formData.append("website", honeypot);
      if (values.resume) {
        formData.append("resume", values.resume);
      }

      const result = await submitJobApplication(formData);
      if (!result.ok) {
        const serverFieldErrors = result.body?.error?.details?.fieldErrors;
        if (serverFieldErrors) {
          setFieldErrors(serverFieldErrors);
        }
        if (result.status === 503) {
          setFallbackMailto(buildMailtoHref());
        }
        setSubmitError(
          result.body?.error?.message ||
            "Could not submit your application. Please verify your details and resume."
        );
        return;
      }

      setSubmittedRef(result.body?.data?.documentId || "RECEIVED");
    } catch {
      setFallbackMailto(buildMailtoHref());
      setSubmitError(
        "Unable to reach the application service right now. Please send your CV directly via email below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <ApplicationSuccess
        applicantName={values.fullName}
        referenceId={submittedRef}
        onReset={() => {
          setSubmittedRef(null);
          setValues({
            fullName: "",
            email: "",
            phone: "",
            jobDocumentId: selectedJobDocumentId,
            coverLetter: "",
            resume: null,
          });
        }}
      />
    );
  }

  return (
    <div
      id="apply-form"
      className="rounded-xl border border-[#dce5d8] bg-[#ffffff] p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-display text-2xl font-semibold text-[#08291a]">
        Apply for This Role
      </h2>
      <p className="mt-1.5 text-xs text-[#6b6d69]">
        All applications are validated prior to submission.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {submitError ? (
          <div
            role="alert"
            className="rounded-lg border border-[#8bc34a]/55 bg-[#f1f5ef] p-4 text-sm text-[#08291a]"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#558b2f]" />
              <span>{submitError}</span>
            </div>
            {fallbackMailto ? (
              <div className="mt-3 pl-6">
                <a
                  href={fallbackMailto}
                  className="inline-flex items-center gap-2 rounded-md bg-[#08291a] px-4 py-2 text-xs font-semibold text-[#f9faf8] transition hover:bg-[#8bc34a] hover:text-[#08291a]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open Pre-Filled Email</span>
                </a>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="hidden" aria-hidden="true">
          <label htmlFor="career-website">Website</label>
          <input
            id="career-website"
            type="text"
            tabIndex={-1}
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="app-fullName" className="block text-xs font-semibold text-[#0f1412]">
            Full Name *
          </label>
          <input
            id="app-fullName"
            type="text"
            required
            value={values.fullName}
            onChange={(e) => setValues((prev) => ({ ...prev, fullName: e.target.value }))}
            className={`${styles.input} mt-1.5`}
          />
          {fieldErrors.fullName ? (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.fullName}</p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="app-email" className="block text-xs font-semibold text-[#0f1412]">
              Email *
            </label>
            <input
              id="app-email"
              type="email"
              required
              value={values.email}
              onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
              className={`${styles.input} mt-1.5`}
            />
            {fieldErrors.email ? (
              <p className="mt-1 text-xs text-red-700">{fieldErrors.email}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="app-phone" className="block text-xs font-semibold text-[#0f1412]">
              Phone *
            </label>
            <input
              id="app-phone"
              type="tel"
              required
              value={values.phone}
              onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
              className={`${styles.input} mt-1.5`}
            />
            {fieldErrors.phone ? (
              <p className="mt-1 text-xs text-red-700">{fieldErrors.phone}</p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="app-job" className="block text-xs font-semibold text-[#0f1412]">
            Position *
          </label>
          <select
            id="app-job"
            value={values.jobDocumentId}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, jobDocumentId: e.target.value }))
            }
            className={`${styles.input} mt-1.5`}
          >
            {jobs.map((job) => (
              <option key={job.documentId} value={job.documentId}>
                {job.title} — {job.location}
              </option>
            ))}
          </select>
          {fieldErrors.jobDocumentId ? (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.jobDocumentId}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="app-resume" className="block text-xs font-semibold text-[#0f1412]">
            Resume / CV (PDF, DOC, DOCX — Max 5 MB) *
          </label>
          <label
            htmlFor="app-resume"
            className="mt-1.5 flex cursor-pointer items-center justify-between rounded-lg border border-dashed border-[#0c291e]/40 bg-[#f2f0ea] px-4 py-3 text-sm text-[#33403a] hover:border-[#0c291e]"
          >
            <span className="truncate">
              {values.resume
                ? `${values.resume.name} (${formatBytes(values.resume.size)})`
                : "Choose resume file..."}
            </span>
            <FileUp className="h-4 w-4 shrink-0 text-[#0c291e]" />
          </label>
          <input
            id="app-resume"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="sr-only"
            onChange={(e) =>
              setValues((prev) => ({
                ...prev,
                resume: e.target.files?.[0] ?? null,
              }))
            }
          />
          {fieldErrors.resume ? (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.resume}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="app-coverLetter"
            className="block text-xs font-semibold text-[#0f1412]"
          >
            Cover Letter
          </label>
          <textarea
            id="app-coverLetter"
            rows={4}
            value={values.coverLetter}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, coverLetter: e.target.value }))
            }
            className={`${styles.input} mt-1.5`}
            placeholder="Briefly share your relevant experience..."
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#08291a] px-6 py-3.5 text-sm font-semibold text-[#f9faf8] transition hover:bg-[#8bc34a] hover:text-[#08291a] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Uploading &amp; Submitting...</span>
            </>
          ) : (
            <span>Submit Application</span>
          )}
        </button>
      </form>
    </div>
  );
}
