"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { logoutAdmin } from "@/services/admin/auth.service";
import type { AdminUser } from "@/types/admin";

export function useAdminAuth(initialUser: AdminUser | null) {
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(initialUser);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = useCallback(async () => {
    setLoggingOut(true);
    try {
      await logoutAdmin();
    } finally {
      setUser(null);
      setLoggingOut(false);
      router.replace("/admin/login");
      router.refresh();
    }
  }, [router]);

  return {
    user,
    setUser,
    loggingOut,
    logout: handleLogout,
  };
}
