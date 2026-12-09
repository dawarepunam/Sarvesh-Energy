import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: BreadcrumbItem[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium tracking-wide uppercase ${
          light ? "text-[#faf9f6]/75" : "text-[#5c6b64]"
        }`}
      >
        <li>
          <Link
            href="/"
            className={light ? "hover:text-[#a5d66b]" : "hover:text-[#0c291e]"}
          >
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            {item.href ? (
              <Link
                href={item.href}
                className={light ? "hover:text-[#a5d66b]" : "hover:text-[#0c291e]"}
              >
                {item.label}
              </Link>
            ) : (
              <span className={light ? "text-[#a5d66b]" : "text-[#0f1412]"}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
