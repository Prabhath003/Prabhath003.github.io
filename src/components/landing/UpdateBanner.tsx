"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { UPDATES } from "@/lib/constants/updates";
import { usePortfolioStore } from "@/lib/stores/usePortfolioStore";
import { cn } from "@/lib/utils/cn";

/**
 * UpdateBanner Component
 * Displays scrolling updates from your resume/career
 * Auto-rotates every few seconds (pauses on hover) with left/right navigation
 */
const ROTATE_MS = 5000;

export function UpdateBanner() {
  const {
    currentUpdateIndex,
    isAutoPlayingUpdates,
    setCurrentUpdateIndex,
    setAutoPlayingUpdates,
  } = usePortfolioStore();

  const [isHovering, setIsHovering] = useState(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  }, []);

  // Pause auto-play after a manual click, resume after a while
  const pauseAutoPlay = () => {
    setAutoPlayingUpdates(false);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setAutoPlayingUpdates(true), 8000);
  };

  const currentUpdate = UPDATES[currentUpdateIndex];

  const handlePrevious = () => {
    setCurrentUpdateIndex(
      currentUpdateIndex === 0 ? UPDATES.length - 1 : currentUpdateIndex - 1
    );
    pauseAutoPlay();
  };

  const handleNext = () => {
    setCurrentUpdateIndex(
      currentUpdateIndex === UPDATES.length - 1 ? 0 : currentUpdateIndex + 1
    );
    pauseAutoPlay();
  };

  // Auto-play logic
  useEffect(() => {
    if (!isAutoPlayingUpdates || isHovering) return;

    const interval = setInterval(() => {
      setCurrentUpdateIndex(
        currentUpdateIndex === UPDATES.length - 1 ? 0 : currentUpdateIndex + 1
      );
    }, ROTATE_MS);

    return () => clearInterval(interval);
  }, [currentUpdateIndex, isAutoPlayingUpdates, isHovering, setCurrentUpdateIndex]);

  return (
    <div
      className={cn(
        "relative w-full bg-transparent border-b border-transparent",
        "px-1 py-2 sm:px-6 sm:py-3 flex items-center justify-center"
      )}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="flex items-center justify-between gap-1 sm:gap-4 w-full max-w-4xl" aria-live="polite">
        {/* Left Arrow */}
        <button
          onClick={handlePrevious}
          className={cn(
            "flex-shrink-0 rounded-lg p-2 transition-all duration-200",
            "hover:bg-white/40 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500",
            "text-slate-700 hover:text-blue-600"
          )}
          aria-label="Previous update"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Content - Text only with backdrop blur */}
        <div className="min-w-0 flex-1 overflow-hidden px-1 py-1 sm:px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentUpdateIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="flex min-w-0 flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-3 text-center sm:text-left rounded-lg px-2 py-1"
            >
              <p className="max-w-full truncate text-sm font-semibold text-slate-900 sm:text-base sm:flex-shrink-0">
                {currentUpdate.title}
              </p>
              <p className="hidden sm:block text-xs text-slate-600 sm:text-sm whitespace-nowrap" aria-hidden>
                —
              </p>
              <p className="max-w-full min-w-0 truncate text-xs text-slate-600 sm:text-sm">
                {currentUpdate.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          className={cn(
            "flex-shrink-0 rounded-lg p-2 transition-all duration-200",
            "hover:bg-white/40 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500",
            "text-slate-700 hover:text-blue-600"
          )}
          aria-label="Next update"
        >
          <ChevronRight size={20} />
        </button>
      </div>

    </div>
  );
}
