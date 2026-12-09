"use client";

import type { ReactNode } from "react";

/* Admin chrome bypass commented out for Frontend-only mode.
import { usePathname } from "next/navigation";
*/

export function PublicHeaderSlot({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <div className="h-[var(--header-height)] shrink-0" aria-hidden="true" />
    </>
  );
}

export function PublicFooterSlot({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
