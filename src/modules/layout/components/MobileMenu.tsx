"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { NavigationItem } from "../types/layout.types";
import type { ButtonLink } from "@/types/strapi";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: NavigationItem[];
  pathname: string;
  primaryCta: ButtonLink;
}

export function MobileMenu({
  open,
  onClose,
  items,
  pathname,
  primaryCta,
}: MobileMenuProps) {
  const [expandedHref, setExpandedHref] = useState<string | null>(null);
  const reduceMotion = useReducedMotionSafe();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#061610]/98 backdrop-blur-md min-[1280px]:hidden"
        >
          <div className="flex h-full flex-col overflow-y-auto px-5 pb-8 pt-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-display text-base font-semibold text-[#faf9f6]">
                Navigation
              </span>
              <button
                type="button"
                aria-label="Close mobile menu"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-[#faf9f6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="mt-5 flex-1 space-y-1.5">
              {items.map((item) => {
                const hasSub = Boolean(item.subItems && item.subItems.length > 0);
                const isExpanded = expandedHref === item.href;
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));

                return (
                  <div key={item.href} className="border-b border-white/10 pb-1.5">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`flex-1 py-2.5 text-base font-medium ${
                          isActive ? "text-[#a5d66b]" : "text-[#faf9f6]"
                        }`}
                      >
                        {item.label}
                      </Link>
                      {hasSub ? (
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-label={`Expand ${item.label}`}
                          onClick={() =>
                            setExpandedHref((prev) => (prev === item.href ? null : item.href))
                          }
                          className="rounded-md p-2 text-[#faf9f6]/80 hover:bg-white/10"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      ) : null}
                    </div>

                    {hasSub && isExpanded ? (
                      <div className="mb-2 ml-3 space-y-1 border-l border-[#a5d66b]/40 pl-3">
                        {item.subItems!.map((sub) => (
                          <Link
                            key={`${sub.href}-${sub.label}`}
                            href={sub.href}
                            onClick={onClose}
                            className="block py-2 text-sm text-[#faf9f6]/80 hover:text-[#a5d66b]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}

              <div className="pt-2">
                <Link
                  href="/careers"
                  onClick={onClose}
                  className="block py-2 text-sm font-medium text-[#faf9f6]/80 hover:text-[#a5d66b]"
                >
                  Careers
                </Link>
                <Link
                  href="/news"
                  onClick={onClose}
                  className="block py-2 text-sm font-medium text-[#faf9f6]/80 hover:text-[#a5d66b]"
                >
                  News &amp; Updates
                </Link>
              </div>
            </nav>

            <div className="mt-6 pt-4">
              <Link
                href={primaryCta.href}
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#8bc34a] px-5 py-3.5 text-sm font-semibold text-[#061610]"
              >
                <span>{primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
