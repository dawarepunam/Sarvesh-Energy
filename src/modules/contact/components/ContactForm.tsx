"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { validateContactForm, type ContactEnquiryFormInput } from "@/lib/validations";
import type { ProjectItem } from "@/modules/projects/types/project.types";
import { submitEnquiry } from "../services/contact-submit";
import styles from "../styles/Contact.module.css";

const DEFAULT_CATEGORIES = [
  "Project Enquiry",
  "Solar Energy Solutions",
  "Wind Energy Solutions",
  "Partnership & Investment",
  "Procurement & Vendors",
  "General Corporate Enquiry",
];

export function EnquirySuccess({
  title,
  message,
  referenceId,
  onReset,
}: {
  title?: string | null;
  message?: string | null;
  referenceId?: string;
  onReset: () => void;
}) {
  return (
    <div
      role="status"
      className="rounded-2xl border border-[#277957]/35 bg-[#f2f0ea] p-8 text-center"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0c291e] text-[#e1ba68]">
        <CheckCircle2 className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold text-[#0f1412]">
        {title || "Enquiry Submitted Successfully"}
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#33403a]">
        {message ||
          "Thank you for reaching out to Sarvesh Energy. Our team has received your enquiry and will respond shortly."}
      </p>
      {referenceId ? (
        <p className="mt-3 font-mono text-xs text-[#277957]">
          Reference ID: {referenceId}
        </p>
      ) : null}
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-lg bg-[#0c291e] px-5 py-2.5 text-sm font-semibold text-[#faf9f6] transition hover:bg-[#133c2c]"
      >
        Send Another Enquiry
      </button>
    </div>
  );
}

export function EnquiryError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
      <span>{message}</span>
    </div>
  );
}

export function ContactForm({
  formTitle,
  formDescription,
  categories,
  projects,
  initialProjectId,
  initialCategory,
  successTitle,
  successMessage,
}: {
  formTitle?: string | null;
  formDescription?: string | null;
  categories?: string[] | null;
  projects: ProjectItem[];
  initialProjectId?: string;
  initialCategory?: string;
  successTitle?: string | null;
  successMessage?: string | null;
}) {
  const categoryOptions =
    categories && categories.length > 0 ? categories : DEFAULT_CATEGORIES;

  const initialCat =
    initialCategory && categoryOptions.includes(initialCategory)
      ? initialCategory
      : initialCategory || categoryOptions[0];

  const [values, setValues] = useState<ContactEnquiryFormInput>({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    enquiryCategory: initialCat,
    subject: initialProjectId ? "Project Enquiry" : "",
    message: "",
    relatedProjectDocumentId: initialProjectId || "",
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactEnquiryFormInput, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const result = await submitEnquiry(values);
      if (!result.ok) {
        const serverFieldErrors = result.body?.error?.details?.fieldErrors;
        if (serverFieldErrors) {
          setFieldErrors(serverFieldErrors);
        }
        setSubmitError(
          result.body?.error?.message ||
            "Could not submit your enquiry. Please review the form and try again."
        );
        return;
      }

      setSubmittedRef(result.body?.data?.documentId || "CONFIRMED");
    } catch {
      setSubmitError("Network error while submitting your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <EnquirySuccess
        title={successTitle}
        message={successMessage}
        referenceId={submittedRef}
        onReset={() => {
          setSubmittedRef(null);
          setValues({
            fullName: "",
            companyName: "",
            email: "",
            phone: "",
            enquiryCategory: categoryOptions[0],
            subject: "",
            message: "",
            relatedProjectDocumentId: "",
            website: "",
          });
        }}
      />
    );
  }

  return (
    <div
      id="enquiry-form"
      className="rounded-2xl border border-[#e2ded3] bg-[#faf9f6] p-6 sm:p-8"
    >
      <h2 className="font-display text-2xl font-bold text-[#0f1412]">
        {formTitle || "Submit an Enquiry"}
      </h2>
      {formDescription ? (
        <p className="mt-2 text-sm text-[#33403a]">{formDescription}</p>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {submitError ? <EnquiryError message={submitError} /> : null}

        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold text-[#0f1412]">
              Full Name *
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={values.fullName}
              onChange={(e) => setValues((prev) => ({ ...prev, fullName: e.target.value }))}
              className={`${styles.input} mt-1.5`}
              placeholder="Your full name"
            />
            {fieldErrors.fullName ? (
              <p className="mt-1 text-xs text-red-700">{fieldErrors.fullName}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="companyName" className="block text-xs font-semibold text-[#0f1412]">
              Company Name
            </label>
            <input
              id="companyName"
              type="text"
              value={values.companyName}
              onChange={(e) => setValues((prev) => ({ ...prev, companyName: e.target.value }))}
              className={`${styles.input} mt-1.5`}
              placeholder="Organization / Company"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-[#0f1412]">
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              required
              value={values.email}
              onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
              className={`${styles.input} mt-1.5`}
              placeholder="name@company.com"
            />
            {fieldErrors.email ? (
              <p className="mt-1 text-xs text-red-700">{fieldErrors.email}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs font-semibold text-[#0f1412]">
              Phone Number *
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={values.phone}
              onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
              className={`${styles.input} mt-1.5`}
              placeholder="+91 ..."
            />
            {fieldErrors.phone ? (
              <p className="mt-1 text-xs text-red-700">{fieldErrors.phone}</p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiryCategory"
              className="block text-xs font-semibold text-[#0f1412]"
            >
              Enquiry Category *
            </label>
            <select
              id="enquiryCategory"
              value={values.enquiryCategory}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, enquiryCategory: e.target.value }))
              }
              className={`${styles.input} mt-1.5`}
            >
              {!categoryOptions.includes(values.enquiryCategory) ? (
                <option value={values.enquiryCategory}>{values.enquiryCategory}</option>
              ) : null}
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {fieldErrors.enquiryCategory ? (
              <p className="mt-1 text-xs text-red-700">{fieldErrors.enquiryCategory}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="relatedProject"
              className="block text-xs font-semibold text-[#0f1412]"
            >
              Related Project (Optional)
            </label>
            <select
              id="relatedProject"
              value={values.relatedProjectDocumentId}
              onChange={(e) =>
                setValues((prev) => ({
                  ...prev,
                  relatedProjectDocumentId: e.target.value,
                }))
              }
              className={`${styles.input} mt-1.5`}
            >
              <option value="">None / General Enquiry</option>
              {projects.map((project) => (
                <option key={project.documentId} value={project.documentId}>
                  {project.title} ({project.capacityLabel})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="block text-xs font-semibold text-[#0f1412]">
            Subject *
          </label>
          <input
            id="subject"
            type="text"
            required
            value={values.subject}
            onChange={(e) => setValues((prev) => ({ ...prev, subject: e.target.value }))}
            className={`${styles.input} mt-1.5`}
            placeholder="Brief subject of your enquiry"
          />
          {fieldErrors.subject ? (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.subject}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-semibold text-[#0f1412]">
            Message *
          </label>
          <textarea
            id="message"
            rows={5}
            required
            value={values.message}
            onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
            className={`${styles.input} mt-1.5`}
            placeholder="Share project capacity requirements, timeline, or enquiry details..."
          />
          {fieldErrors.message ? (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.message}</p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0c291e] px-6 py-3.5 text-sm font-semibold text-[#faf9f6] transition hover:bg-[#133c2c] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Enquiry</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
