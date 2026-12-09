import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { PageHeaderProps } from "./PageHeader.types";
import styles from "./PageHeader.module.scss";

export function PageHeader({
  eyebrow,
  title,
  description,
  backHref,
  backLabel = "Back",
  actions,
}: PageHeaderProps) {
  return (
    <header className={styles.headerCard}>
      <div>
        {backHref ? (
          <Link href={backHref} className={styles.backLink}>
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{backLabel}</span>
          </Link>
        ) : null}
        {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
        <h2 className={styles.title}>{title}</h2>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </header>
  );
}
