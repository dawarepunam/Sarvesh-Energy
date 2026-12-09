import type { ReactNode } from "react";

/* Admin portal disabled / commented out for Frontend-only mode.
import { ToastProvider } from "@/components/admin/common/ToastProvider";
import "@/styles/admin/admin-global.scss";
*/

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
