"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sun } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants/navigation";
import { NavigationSuggestions } from "@/components/ui/NavigationSuggestions";
import { usePortfolioStore } from "@/lib/stores/usePortfolioStore";
import { cn } from "@/lib/utils/cn";

// On the landing page, "take me home" is pointless, so rotate through the other sections
const ROTATING_ITEMS = NAV_ITEMS.filter((item) => item.href !== "/");
const TYPING_SPEED_MS = 30;
const PAUSE_MS = 2500;

const STATS = [
  { value: "10K+", label: "Docs in agentic RAG" },
  { value: "<300ms", label: "Voice AI latency" },
  { value: "8,000+", label: "Keys auto-filled" },
];

interface ChatbotNavigationProps {
  /** Typing begins once the section is visible */
  start?: boolean;
}

/**
 * ChatbotNavigation Component
 * Chatbot-style navigation:
 * - Cycles through typed questions; "Explore" opens the one currently shown
 * - Hover (desktop) or tap (touch) to see all suggestions
 */
export function ChatbotNavigation({ start = true }: ChatbotNavigationProps) {
  const router = useRouter();
  const { isShowingSuggestions, setShowingSuggestions } = usePortfolioStore();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const current = ROTATING_ITEMS[questionIndex];
  const isTyping = charIndex < current.question.length;

  // Typing animation: type, pause, move to next question (paused while suggestions are open)
  useEffect(() => {
    if (!start || isShowingSuggestions) return;
    const timer = isTyping
      ? setTimeout(() => setCharIndex((c) => c + 1), TYPING_SPEED_MS)
      : setTimeout(() => {
          setCharIndex(0);
          setQuestionIndex((i) => (i + 1) % ROTATING_ITEMS.length);
        }, PAUSE_MS);
    return () => clearTimeout(timer);
  }, [start, isTyping, charIndex, isShowingSuggestions]);

  // Close suggestions on outside tap / Escape
  useEffect(() => {
    if (!isShowingSuggestions) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setShowingSuggestions(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowingSuggestions(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isShowingSuggestions, setShowingSuggestions]);

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, delay: 0.2 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate={start ? "visible" : "hidden"}
      className="relative flex w-full max-w-lg flex-col justify-center gap-6 px-5 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
    >
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Sun size={20} className="text-gold animate-[spin_12s_linear_infinite]" />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">
            Interactive Assistant
          </h2>
        </div>
        <p className="text-xs text-muted">
          Ask me anything about my background, projects, or skills
        </p>
      </div>

      {/* Chat-like input area with dropdown */}
      <div
        ref={rootRef}
        className="relative z-20"
        // Hover only for real mice: on touch, the emulated mouseenter would fight the tap toggle
        onPointerEnter={(e) => e.pointerType === "mouse" && setShowingSuggestions(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setShowingSuggestions(false)}
      >
        <div
          className={cn(
            "solar-card rounded-xl p-4",
            isShowingSuggestions && "border-sun/60 shadow-[0_12px_40px_-12px_var(--glow)]"
          )}
        >
          {/* Typed question (tap to open suggestions) */}
          <button
            type="button"
            onClick={() => setShowingSuggestions(!isShowingSuggestions)}
            aria-expanded={isShowingSuggestions}
            aria-haspopup="menu"
            aria-label="Show suggested questions"
            className="block min-h-12 w-full text-left"
          >
            <span className="text-base text-fg sm:text-lg">
              {current.question.slice(0, charIndex)}
              {isTyping && (
                <span className="caret h-6" aria-hidden />
              )}
            </span>
          </button>

          {/* Explore: go to the question currently shown */}
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setShowingSuggestions(false);
                router.push(current.href);
              }}
              aria-label={`Explore: ${current.label}`}
              className={cn(
                "btn-solar inline-flex items-center gap-2 rounded-lg px-4 py-2 font-semibold",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              )}
            >
              <span>Explore</span>
              <Send size={18} />
            </button>
          </div>
        </div>

        {/* Suggestions dropdown */}
        <NavigationSuggestions
          isOpen={isShowingSuggestions}
          onSelect={() => setShowingSuggestions(false)}
          className="top-full"
        />
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-3 text-center">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={start ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 0.5 + i * 0.12, duration: 0.5 }}
            className="solar-card rounded-xl p-3 sm:p-4"
          >
            <div className="text-solar text-base font-bold sm:text-lg">{stat.value}</div>
            <div className="text-[11px] leading-tight text-muted sm:text-xs">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Bottom hint */}
      <AnimatePresence>
        {!isShowingSuggestions && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center text-xs text-muted"
          >
            ✨ Hover or tap the question to see all suggestions
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
