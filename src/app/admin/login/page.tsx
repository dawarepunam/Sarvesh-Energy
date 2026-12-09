import { redirect } from "next/navigation";

/* Admin login disabled / commented out for Frontend-only mode. */
export default function AdminLoginPage() {
  redirect("/");
}
