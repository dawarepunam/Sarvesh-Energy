"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { ButtonLink } from "@/types/strapi";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import styles from "../styles/Header.module.css";

interface NavDropdownProps {
  label: string;
  href: string;
  isActive: boolean;
  items: ButtonLink[];
}

export function NavDropdown({ label, href, isActive, items }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={styles.navItem}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div
        className={`flex items-center rounded-[7px] transition ${
          isActive ? "bg-[#e1ba68]/12 text-[#e1ba68]" : "hover:bg-white/8"
        }`}
      >
        <Link
          href={href}
          className={`${styles.navLink} !bg-transparent !pr-1 ${isActive ? "!text-[#e1ba68]" : ""}`}
        >
          <span>{label}</span>
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-label={`Toggle ${label} menu`}
          onClick={() => setOpen((prev) => !prev)}
          className="mr-1 rounded p-0.5 text-[#faf9f6]/80 transition hover:text-[#e1ba68]"
        >
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
            className={styles.dropdownMenu}
          >
            {items.map((item) => (
              <Link
                key={`${item.href}-${item.label}`}
                href={item.href}
                onClick={() => setOpen(false)}
                className={styles.dropdownLink}
              >
                <span>{item.label}</span>
                {item.description ? (
                  <span className={styles.dropdownSubtext}>{item.description}</span>
                ) : null}
              </Link>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
