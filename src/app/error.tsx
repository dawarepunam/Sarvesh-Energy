"use client";

import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto flex min-h-[55vh] max-w-[1280px] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#8bc34a] uppercase">
        Service Notice
      </p>
      <h1 className="mt-3 font-display text-2xl font-bold text-[#0f1412] md:text-4xl">
        Unable to load this view right now
      </h1>
      <p className="mt-3 max-w-lg text-sm text-[#33403a]">
        {error?.message || "An unexpected error occurred while loading content from Strapi."}
      </p>
      <div className="mt-7 flex gap-4">
        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-[#0c291e] px-5 py-2.5 text-sm font-semibold text-[#faf9f6] transition hover:bg-[#133c2c]"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-lg border border-[#e2ded3] bg-[#f2f0ea] px-5 py-2.5 text-sm font-semibold text-[#0f1412]"
        >
          Go Home
        </Link>
      </div>
    </section>
  );
}
