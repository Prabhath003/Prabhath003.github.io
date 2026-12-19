"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { NavigationSuggestions } from "@/components/ui/NavigationSuggestions";
import { cn } from "@/lib/utils/cn";

interface PageChatNavigationProps {
  question: string;
}

/**
 * PageChatNavigation Component
 * Chat-style navigation for portfolio pages
 * Features:
 * - Static question display
 * - Dropdown navigation suggestions on hover (desktop) or tap (touch)
 * - Closes on outside click / Escape
 */
export function PageChatNavigation({ question }: PageChatNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={rootRef}
      className="relative z-30 mx-auto w-full max-w-xl"
      // Hover only for real mice: on touch, the emulated mouseenter would fight the tap toggle
      onPointerEnter={(e) => e.pointerType === "mouse" && setIsOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setIsOpen(false)}
    >
      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0.95, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className={cn(
          "flex w-full items-center justify-between gap-4 rounded-full border-2 bg-white/90 text-left backdrop-blur-sm transition-all duration-200",
          "px-5 py-3 sm:px-6",
          isOpen
            ? "border-blue-400 shadow-xl"
            : "border-slate-300 hover:border-slate-400 shadow-lg"
        )}
      >
        <span className="flex-1 text-sm text-slate-700 line-clamp-2">
          {question}
        </span>
        <span
          className={cn(
            "flex-shrink-0 rounded-lg p-2 transition-all duration-200",
            isOpen ? "text-blue-600 bg-blue-50" : "text-slate-400"
          )}
          aria-hidden
        >
          <Send size={16} />
        </span>
      </motion.button>

      {/* Navigation suggestions dropdown (pt-2 keeps hover alive across the gap) */}
      <NavigationSuggestions
        isOpen={isOpen}
        onSelect={() => setIsOpen(false)}
        className="top-full"
      />
    </div>
  );
}
