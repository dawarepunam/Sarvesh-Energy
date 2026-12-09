"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export function PublicHeaderSlot({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      {children}
      {!isHome ? (
        <div className="h-[var(--header-height)] shrink-0" aria-hidden="true" />
      ) : null}
    </>
  );
}

export function PublicFooterSlot({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
