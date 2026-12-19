"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useTypedSequence } from "@/lib/hooks/useTypedSequence";

interface LoadingScreenProps {
  onComplete: () => void;
}

const FULL_TEXT = ["Welcome to\nPrabhath's Portfolio"] as const;
const HOLD_AFTER_TYPING_MS = 600;

/**
 * LoadingScreen Component
 * Types a short welcome message, then hands over to the main content.
 * The parent skips it on repeat visits within the same browser session.
 */
export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const { parts, done } = useTypedSequence(FULL_TEXT, { speed: 30 });

  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(onComplete, HOLD_AFTER_TYPING_MS);
    return () => clearTimeout(timer);
  }, [done, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-white"
      aria-hidden
    >
      <motion.div
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <p className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 whitespace-pre-wrap">
          {parts[0]}
          {!done && (
            <span className="ml-1 inline-block h-8 w-1 animate-pulse bg-blue-600" />
          )}
        </p>
      </motion.div>
    </motion.div>
  );
}
