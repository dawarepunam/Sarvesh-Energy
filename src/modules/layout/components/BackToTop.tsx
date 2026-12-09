"use client";

import { ArrowUp } from "lucide-react";
import { useScrollPosition } from "@/hooks/useScrollPosition";

export function BackToTop() {
  const visible = useScrollPosition(420);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#0c291e] text-[#a5d66b] shadow-lg ring-1 ring-[#a5d66b]/35 transition hover:-translate-y-0.5 hover:bg-[#133c2c]"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
