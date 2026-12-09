import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Breadcrumbs, type BreadcrumbItem } from "@/modules/layout";
import { StrapiImage } from "@/components/ui/StrapiImage";
import { StatePanel } from "@/components/ui/StatePanel";
import { formatDate } from "@/utils/format";
import type { NewsItem } from "../types/news.types";
import styles from "../styles/News.module.css";

export function NewsHero({
  title = "News & Updates",
  subtitle = "Verified project milestones, corporate announcements, and clean energy updates from Sarvesh Energy.",
  breadcrumbs = [{ label: "News & Updates" }],
}: {
  title?: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
}) {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <Breadcrumbs items={breadcrumbs} light />
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#e1ba68] uppercase">
          Press &amp; Announcements
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold text-[#faf9f6] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#faf9f6]/80 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

export function NewsCard({ article }: { article: NewsItem }) {
  return (
    <Link href={`/news/${article.slug}`} className={`${styles.card} group flex h-full flex-col`}>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c291e]">
        <StrapiImage
          media={article.coverImage}
          fallbackAlt={article.title}
          preferredSize="medium"
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#277957] uppercase">{article.category}</span>
          <span className="inline-flex items-center gap-1 text-[#5c6b64]">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(article.publishedDate)}
          </span>
        </div>

        <h2 className="mt-2.5 font-display text-xl font-semibold text-[#0f1412]">
          {article.title}
        </h2>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#33403a]">
          {article.summary}
        </p>

        <span className="mt-5 inline-flex items-center gap-1.5 border-t border-[#e2ded3] pt-3.5 text-xs font-semibold text-[#0c291e]">
          <span>Read Article</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

export function NewsListing({
  articles,
  isError,
  errorMessage,
}: {
  articles: NewsItem[];
  isError?: boolean;
  errorMessage?: string | null;
}) {
  if (isError) {
    return (
      <section className="py-16">
        <div className={styles.inner}>
          <StatePanel
            variant="error"
            title="Unable to Load News & Updates"
            description={errorMessage || "Please verify the Strapi API connection."}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-14">
      <div className={styles.inner}>
        {articles.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <NewsCard key={article.documentId} article={article} />
            ))}
          </div>
        ) : (
          <StatePanel
            variant="empty"
            title="News & Updates Managed in Strapi"
            description="Published corporate updates and press releases in Strapi will appear here."
          />
        )}
      </div>
    </section>
  );
}
