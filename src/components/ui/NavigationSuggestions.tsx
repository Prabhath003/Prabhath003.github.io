"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  User,
  Briefcase,
  Zap,
  Code,
  Mail,
  FileText,
} from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants/navigation";
import { normalizePath } from "@/lib/utils/navigation";
import { cn } from "@/lib/utils/cn";

interface NavigationSuggestionsProps {
  isOpen: boolean;
  onSelect?: (href: string) => void;
  className?: string;
}

const ICONS: Record<string, React.ReactNode> = {
  home: <Home size={18} />,
  about: <User size={18} />,
  projects: <Code size={18} />,
  experience: <Briefcase size={18} />,
  skills: <Zap size={18} />,
  contact: <Mail size={18} />,
  resume: <FileText size={18} />,
};

/**
 * NavigationSuggestions Component
 * Displays navigation suggestions in a dropdown format
 * Shows question-based navigation items with icons; the current page is marked
 */
export function NavigationSuggestions({
  isOpen,
  onSelect,
  className = "",
}: NavigationSuggestionsProps) {
  const currentPath = normalizePath(usePathname());
  const navRef = useRef<HTMLElement>(null);

  // On small screens the list can open below the fold: bring it into view
  useEffect(() => {
    if (!isOpen || !navRef.current) return;
    const rect = navRef.current.getBoundingClientRect();
    if (rect.bottom > window.innerHeight) {
      navRef.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [isOpen]);

  const containerVariants = {
    hidden: { opacity: 0, y: -10, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

  if (!isOpen) return null;

  return (
    <div className={cn("absolute left-0 right-0 z-50 w-full pt-2", className)}>
      <motion.nav
        ref={navRef}
        aria-label="Portfolio sections"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="rounded-lg border border-slate-200 bg-white/95 backdrop-blur-md p-3 shadow-xl max-h-96 overflow-y-auto"
      >
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Suggestions
        </p>
        <ul className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const isCurrent = item.href === currentPath;
            return (
              <motion.li key={item.id} variants={itemVariants}>
                <Link
                  href={item.href}
                  onClick={() => onSelect?.(item.href)}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-all",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                    isCurrent
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                  )}
                >
                  <span className="flex-shrink-0 opacity-80">{ICONS[item.id]}</span>
                  <span className="flex-1 font-medium">{item.question}</span>
                  {isCurrent && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-500">
                      You&apos;re here
                    </span>
                  )}
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </motion.nav>
    </div>
  );
}
