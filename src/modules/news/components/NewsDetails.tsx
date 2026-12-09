import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import { StrapiImage } from "@/components/ui/StrapiImage";
import { formatDate } from "@/utils/format";
import type { NewsItem } from "../types/news.types";
import { NewsCard } from "./NewsList";
import styles from "../styles/News.module.css";

export function NewsDetails({ article }: { article: NewsItem }) {
  return (
    <article className="py-12">
      <div className="mx-auto max-w-4xl px-5">
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#5c6b64]">
          <span className="rounded bg-[#0c291e] px-2.5 py-1 font-semibold text-[#a5d66b]">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#277957]" />
            {formatDate(article.publishedDate)}
          </span>
          {article.authorName ? (
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#277957]" />
              {article.authorName}
            </span>
          ) : null}
        </div>

        <p className="mt-6 text-lg font-medium leading-relaxed text-[#0f1412]">
          {article.summary}
        </p>

        {article.coverImage ? (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl bg-[#0c291e]">
            <StrapiImage
              media={article.coverImage}
              fallbackAlt={article.title}
              preferredSize="large"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="mt-8">
          <RichTextBlocks content={article.content} />
        </div>

        <div className="mt-12 border-t border-[#e2ded3] pt-6">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0c291e] hover:text-[#277957]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All News &amp; Updates</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function RelatedNews({ articles }: { articles: NewsItem[] }) {
  if (articles.length === 0) return null;

  return (
    <section className="bg-[#f2f0ea] py-14">
      <div className={styles.inner}>
        <h2 className="font-display text-2xl font-bold text-[#0f1412]">
          Related Updates
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <NewsCard key={article.documentId} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
