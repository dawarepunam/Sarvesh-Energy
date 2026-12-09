import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Sarvesh Energy Private Ltd. outlining information collection, enquiries, and corporate communications.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[#121312] py-16 text-[#faf8f3] sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#c8a45d] uppercase">
            Corporate Governance &amp; Legal
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#faf8f3]/78">
            Sarvesh Energy Private Ltd. is committed to handling corporate enquiries and visitor communications responsibly.
          </p>
        </div>
      </section>

      <section className="bg-[#faf8f3] py-14 text-[#121312] sm:py-16">
        <div className="mx-auto max-w-[900px] space-y-8 px-5 text-base leading-relaxed text-[#464844]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#121312]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you reach out via our contact channels or submit a project or career enquiry, we collect only the contact details and message content you voluntarily share (such as your name, organization, email address, and telephone number).
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#121312]">
              2. How We Use Information
            </h2>
            <p className="mt-2">
              Submitted contact information is used solely to respond to business enquiries, project development discussions, vendor coordination, or recruitment communications with Sarvesh Energy Private Ltd. We do not sell or lease personal contact details to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#121312]">
              3. Contact for Privacy Questions
            </h2>
            <p className="mt-2">
              For questions regarding this Privacy Policy, please contact Sarvesh Energy Private Ltd. at{" "}
              <a
                href="mailto:contact@sarveshenergy.in"
                className="font-semibold text-[#9a7b3e] hover:underline"
              >
                contact@sarveshenergy.in
              </a>{" "}
              or +91 9552533333.
            </p>
          </div>

          <div className="border-t border-[#e4dec9] pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#121312] hover:text-[#9a7b3e]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
