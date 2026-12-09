export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastMessage {
  id: string;
  variant: ToastVariant;
  title: string;
  description?: string;
  durationMs?: number;
}

export interface AdminApiErrorPayload {
  error?: {
    status?: number;
    name?: string;
    message?: string;
    details?: {
      fieldErrors?: Record<string, string>;
    };
  };
}

export interface AdminApiResult<T> {
  ok: boolean;
  status: number;
  data?: T;
  error?: {
    status: number;
    message: string;
    fieldErrors?: Record<string, string>;
  };
}
