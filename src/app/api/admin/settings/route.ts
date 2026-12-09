import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function GET() {
  return proxyAdminRequest({
    strapiPath: "admin-portal/settings-status",
    method: "GET",
  });
}
