import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import type { NewsItem } from "@/modules/news/types/news.types";
import { Reveal } from "@/components/ui/Reveal";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Home.module.css";

export function LatestNewsPreview({ articles }: { articles: NewsItem[] }) {
  if (!articles || articles.length === 0) return null;

  return (
    <section className={styles.sectionMuted}>
      <div className={styles.sectionInner}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className={styles.eyebrow}>Corporate Updates</p>
            <h2 className={styles.sectionHeading}>Latest News &amp; Insights</h2>
            <p className="mt-3 text-base text-[#464844]">
              Announcements, project milestones, and clean energy perspectives from Sarvesh Energy Private Ltd.
            </p>
          </Reveal>

          <Link
            href="/news"
            className="inline-flex items-center gap-2 self-start rounded-md border border-[#08291a] px-5 py-3 text-sm font-semibold text-[#08291a] transition hover:bg-[#08291a] hover:text-[#f9faf8]"
          >
            <span>All News &amp; Updates</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {articles.slice(0, 2).map((article, idx) => (
            <Reveal key={article.documentId} delay={idx * 0.06}>
              <Link
                href={`/news/${article.slug}`}
                className={`${styles.cardSurface} group flex h-full flex-col overflow-hidden`}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0d3b26]">
                  <StrapiImage
                    media={article.coverImage}
                    fallbackAlt={article.title}
                    preferredSize="medium"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold tracking-wider text-[#558b2f] uppercase">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[#6b6d69]">
                      <Calendar className="h-3.5 w-3.5" />
                      {article.publishedDate}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#08291a] group-hover:text-[#558b2f]">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#464844]">
                    {article.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 border-t border-[#dce5d8] pt-3.5 text-xs font-semibold text-[#08291a] group-hover:text-[#558b2f]">
                    Read More <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
