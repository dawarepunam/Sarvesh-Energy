import Link from "next/link";
import { AlertTriangle, Inbox } from "lucide-react";

interface StatePanelProps {
  variant: "empty" | "error";
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function StatePanel({
  variant,
  title,
  description,
  actionLabel,
  actionHref,
}: StatePanelProps) {
  const isError = variant === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className="mx-auto max-w-2xl rounded-xl border border-[#e2ded3] bg-[#f2f0ea] px-6 py-10 text-center"
    >
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#0c291e] text-[#a5d66b]">
        {isError ? <AlertTriangle className="h-5 w-5" /> : <Inbox className="h-5 w-5" />}
      </div>
      <h2 className="text-xl font-semibold text-[#0f1412]">{title}</h2>
      <p className="mt-2 text-sm text-[#33403a]">{description}</p>
      {actionLabel && actionHref ? (
        <div className="mt-6">
          <Link
            href={actionHref}
            className="inline-flex items-center rounded-md bg-[#0c291e] px-5 py-2.5 text-sm font-medium text-[#faf9f6] transition hover:bg-[#133c2c]"
          >
            {actionLabel}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
