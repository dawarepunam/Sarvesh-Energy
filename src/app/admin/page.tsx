import { redirect } from "next/navigation";

/* Admin portal disabled / commented out for Frontend-only mode. */
export default function AdminIndexPage() {
  redirect("/");
}
