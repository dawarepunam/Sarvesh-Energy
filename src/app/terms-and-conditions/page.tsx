import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing use of the Sarvesh Energy Private Ltd. corporate website and informational disclosures.",
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <section className="bg-[#121312] py-16 text-[#faf8f3] sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#c8a45d] uppercase">
            Corporate Governance &amp; Legal
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#faf8f3]/78">
            Governing access to informational materials published by Sarvesh Energy Private Ltd.
          </p>
        </div>
      </section>

      <section className="bg-[#faf8f3] py-14 text-[#121312] sm:py-16">
        <div className="mx-auto max-w-[900px] space-y-8 px-5 text-base leading-relaxed text-[#464844]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#121312]">
              1. Informational Purpose
            </h2>
            <p className="mt-2">
              Content on this website provides a corporate overview of Sarvesh Energy Private Ltd., its wind and solar verticals, proposed renewable developments, and evaluated technology categories. Proposed capacities, timelines, and configurations remain subject to technical, commercial, and statutory approvals.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#121312]">
              2. Intellectual Property
            </h2>
            <p className="mt-2">
              The Sarvesh Energy name, corporate emblem, and editorial materials displayed on this website belong to Sarvesh Energy Private Ltd. and may not be reproduced for commercial misrepresentation without prior written consent.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#121312]">
              3. Governing Jurisdiction
            </h2>
            <p className="mt-2">
              These terms are governed by the applicable laws of India, with corporate office communications anchored at Pune, Maharashtra.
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
