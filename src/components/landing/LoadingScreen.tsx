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
 * A sun rises behind a typed welcome message, then the screen fades into the site.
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
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-bg"
      aria-hidden
    >
      {/* Rising sun */}
      <motion.div
        initial={{ y: "45vh", scale: 0.6, opacity: 0 }}
        animate={{ y: "0vh", scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute left-1/2 top-1/2 -ml-[30vmin] -mt-[30vmin] h-[60vmin] w-[60vmin] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgb(255 214 120 / 0.55) 0%, rgb(249 115 22 / 0.28) 35%, rgb(225 29 72 / 0.08) 60%, transparent 72%)",
        }}
      />
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative text-center"
      >
        <p className="whitespace-pre-wrap text-4xl font-bold text-fg sm:text-5xl lg:text-6xl">
          {parts[0]}
          {!done && <span className="caret h-9 sm:h-11" />}
        </p>
      </motion.div>
    </motion.div>
  );
}
