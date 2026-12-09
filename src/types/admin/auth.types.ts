export type AdminRoleType =
  | "super_admin"
  | "admin"
  | "content_manager"
  | "project_manager"
  | "hr_manager"
  | "viewer";

export type AdminModuleKey =
  | "dashboard"
  | "website"
  | "projects"
  | "enquiries"
  | "quotations"
  | "careers"
  | "news"
  | "media"
  | "users"
  | "reports"
  | "settings"
  | "activity_logs";

export interface AdminRoleInfo {
  id: number;
  name: string;
  type: AdminRoleType;
}

export interface AdminUser {
  id: number;
  documentId?: string;
  username: string;
  email: string;
  role: AdminRoleInfo;
  allowedModules: AdminModuleKey[];
}

export interface AdminSessionState {
  authenticated: boolean;
  user: AdminUser | null;
  expiresAt?: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: AdminUser;
  expiresAt: string;
}
