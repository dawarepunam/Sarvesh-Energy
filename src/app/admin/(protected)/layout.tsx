import { redirect } from "next/navigation";
import type { ReactNode } from "react";

/* Admin protected routes disabled / commented out for Frontend-only mode. */
export default function ProtectedAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  void children;
  redirect("/");
}
