import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { TechnologyItem } from "../types/technology.types";
import { StrapiImage } from "@/components/ui/StrapiImage";
import { StatePanel } from "@/components/ui/StatePanel";
import styles from "../styles/Technology.module.css";

export function TechnologyCard({ item }: { item: TechnologyItem }) {
  return (
    <Link
      href={`/technology/${item.slug}`}
      className={`${styles.card} group flex h-full flex-col`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c291e]">
        <StrapiImage
          media={item.coverImage}
          fallbackAlt={item.title}
          preferredSize="medium"
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-md bg-[#061610]/85 px-2.5 py-1 text-xs font-semibold text-[#e1ba68]">
          {item.deploymentStatus}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-semibold tracking-wide text-[#277957] uppercase">
          {item.category}
        </span>
        <h2 className="mt-2 font-display text-xl font-semibold text-[#0f1412]">
          {item.title}
        </h2>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#33403a]">
          {item.summary}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 border-t border-[#e2ded3] pt-3.5 text-xs font-semibold text-[#0c291e]">
          <span>Read Technology Details</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

export function TechnologyGrid({
  items,
  isError,
  errorMessage,
}: {
  items: TechnologyItem[];
  isError?: boolean;
  errorMessage?: string | null;
}) {
  if (isError) {
    return (
      <section className="py-16">
        <div className={styles.inner}>
          <StatePanel
            variant="error"
            title="Unable to Load Technologies"
            description={errorMessage || "Please verify the Strapi API connection."}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-14">
      <div className={styles.inner}>
        {items.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <TechnologyCard key={item.documentId} item={item} />
            ))}
          </div>
        ) : (
          <StatePanel
            variant="empty"
            title="Technology Catalog Managed in Strapi"
            description="Published technology entries created in Strapi will appear here automatically."
          />
        )}
      </div>
    </section>
  );
}
