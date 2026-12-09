const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s\-()]{6,22}$/;

export const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
export const ALLOWED_RESUME_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;
export const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024;

export interface ContactEnquiryFormInput {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  enquiryCategory: string;
  subject: string;
  message: string;
  relatedProjectDocumentId?: string;
  website?: string;
}

export function validateContactForm(
  values: ContactEnquiryFormInput
): Partial<Record<keyof ContactEnquiryFormInput, string>> {
  const errors: Partial<Record<keyof ContactEnquiryFormInput, string>> = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid corporate or personal email address.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (!PHONE_PATTERN.test(values.phone.trim()) || digits.length < 7 || digits.length > 15) {
    errors.phone = "Please enter a valid contact phone number.";
  }

  if (!values.enquiryCategory.trim()) {
    errors.enquiryCategory = "Please select an enquiry category.";
  }

  if (values.subject.trim().length < 3) {
    errors.subject = "Please enter a concise subject.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please provide at least 10 characters describing your enquiry.";
  }

  return errors;
}

export interface JobApplicationFormInput {
  fullName: string;
  email: string;
  phone: string;
  jobDocumentId: string;
  coverLetter: string;
  resume: File | null;
}

export function validateJobApplicationForm(
  values: JobApplicationFormInput
): Partial<Record<keyof JobApplicationFormInput, string>> {
  const errors: Partial<Record<keyof JobApplicationFormInput, string>> = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (!PHONE_PATTERN.test(values.phone.trim()) || digits.length < 7 || digits.length > 15) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.jobDocumentId.trim()) {
    errors.jobDocumentId = "Please select a job position.";
  }

  if (!values.resume) {
    errors.resume = "Please upload your resume (PDF, DOC, or DOCX).";
  } else {
    const fileName = values.resume.name.toLowerCase();
    const hasAllowedExt = ALLOWED_RESUME_EXTENSIONS.some((ext) => fileName.endsWith(ext));
    const hasAllowedMime =
      !values.resume.type ||
      ALLOWED_RESUME_MIME_TYPES.includes(
        values.resume.type as (typeof ALLOWED_RESUME_MIME_TYPES)[number]
      );

    if (!hasAllowedExt || !hasAllowedMime) {
      errors.resume = "Only PDF, DOC, and DOCX files are accepted.";
    } else if (values.resume.size <= 0 || values.resume.size > MAX_RESUME_SIZE_BYTES) {
      errors.resume = "Resume file size must be 5 MB or less.";
    }
  }

  return errors;
}
