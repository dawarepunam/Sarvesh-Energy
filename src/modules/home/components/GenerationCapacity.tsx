"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import type { StatItem } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import styles from "../styles/Home.module.css";

function AnimatedMetricValue({ raw }: { raw: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduceMotion = useReducedMotionSafe();

  const match = raw.match(/^([^0-9]*)(\d+)(.*)$/);
  const target = match ? Number.parseInt(match[2], 10) : null;
  const [displayNum, setDisplayNum] = useState<number>(target ?? 0);

  useEffect(() => {
    if (!inView || target === null || reduceMotion) {
      if (target !== null) setDisplayNum(target);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    setDisplayNum(0);
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, reduceMotion]);

  if (!match || target === null) {
    return <span ref={ref}>{raw}</span>;
  }

  return (
    <span ref={ref}>
      {match[1]}
      {displayNum}
      {match[3]}
    </span>
  );
}

export function GenerationCapacity({
  eyebrow,
  title,
  description,
  stats,
}: {
  eyebrow?: string | null;
  title?: string | null;
  description?: string | null;
  stats?: StatItem[] | null;
}) {
  if (!stats || stats.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.sectionInner}>
        <Reveal className="max-w-2xl">
          {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
          {title ? <h2 className={styles.sectionHeading}>{title}</h2> : null}
          {description ? (
            <p className="mt-3 text-base text-[#464844]">{description}</p>
          ) : null}
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, idx) => (
            <Reveal key={`${item.label}-${idx}`} delay={idx * 0.06}>
              <div className="group flex h-full flex-col justify-between rounded-xl border border-[#e4dec9] bg-[#ffffff] p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#c8a45d]">
                <div>
                  <div className="h-0.5 w-12 bg-gradient-to-r from-[#c8a45d] to-[#9a7b3e]" />
                  <div className="mt-5 font-mono text-2xl font-bold text-[#121312] sm:text-3xl">
                    <AnimatedMetricValue raw={item.value} />
                    {item.unit ? (
                      <span className="ml-1 text-base font-medium text-[#9a7b3e]">
                        {item.unit}
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-2 text-base font-semibold text-[#121312]">
                    {item.label}
                  </div>
                  {item.caption ? (
                    <p className="mt-1.5 text-sm text-[#6b6d69]">{item.caption}</p>
                  ) : null}
                </div>
                {item.verificationNote ? (
                  <p className="mt-4 border-t border-[#e4dec9] pt-3 font-mono text-[11px] font-semibold tracking-wider text-[#9a7b3e] uppercase">
                    {item.verificationNote}
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
