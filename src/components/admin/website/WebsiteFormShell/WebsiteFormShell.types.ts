import type { ReactNode } from "react";

export interface WebsiteFormShellProps {
  title: string;
  subtitle: string;
  backHref?: string;
  backLabel?: string;
  loading?: boolean;
  saving?: boolean;
  error?: string | null;
  readOnly?: boolean;
  onRetry?: () => void;
  onSaveDraft?: () => void;
  onPublish: () => void;
  children: ReactNode;
}
