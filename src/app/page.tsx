"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { UpdateBanner } from "@/components/landing/UpdateBanner";
import { IntroSection } from "@/components/landing/IntroSection";
import { ChatbotNavigation } from "@/components/landing/ChatbotNavigation";
import { NeuralNetworkBackground } from "@/components/landing/NeuralNetworkBackground";
import { LoadingScreen } from "@/components/landing/LoadingScreen";
import { Footer } from "@/components/layout/Footer";

const INTRO_SEEN_KEY = "portfolio:intro-seen";

/**
 * Landing Page
 * - Welcome screen (first visit in a browser session only)
 * - Neural Network animated background
 * - Intro + chatbot-style navigation, revealed right after the welcome screen
 * - Update banner at top (in portrait it appears once you scroll)
 * - Footer with contacts and projects
 */
export default function Home() {
  // null = not decided yet (before hydration), so server HTML and first client render match
  const [showIntro, setShowIntro] = useState<boolean | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
    } catch {
      // storage unavailable (private mode etc.): just play the intro
    }
    const timer = setTimeout(() => setShowIntro(!seen), 0);

    const handleScroll = () => setScrollY(window.scrollY);
    const handleResize = () =>
      setIsPortrait(window.innerHeight > window.innerWidth);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    const initTimer = setTimeout(() => {
      handleScroll();
      handleResize();
    }, 0);

    return () => {
      clearTimeout(timer);
      clearTimeout(initTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleIntroComplete = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // ignore
    }
    setShowIntro(false);
  }, []);

  const ready = showIntro === false;
  // Portrait: show banner after scrolling down 100px. Landscape: always.
  const showBanner = !isPortrait || scrollY > 100;
  const reveal = { delay: 0.15, duration: 0.5 };

  return (
    <div className="flex flex-col overflow-x-hidden bg-white text-slate-900">
      {/* Welcome screen */}
      <AnimatePresence>
        {showIntro !== false && (
          <LoadingScreen key="loading" onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      <main className="relative min-h-screen w-full flex flex-col overflow-hidden lg:flex-row pt-20 sm:pt-16 lg:pt-0 lg:h-screen">
        {/* Neural Network Background - mounts after the welcome screen */}
        {ready && (
          <div className="absolute inset-0 z-0">
            <NeuralNetworkBackground />
          </div>
        )}

        <div className="relative z-10 flex h-full w-full flex-col lg:flex-row items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
            transition={reveal}
            className="flex h-full w-full flex-col items-center justify-center"
          >
            <IntroSection start={ready} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
            transition={reveal}
            className="flex h-full w-full flex-col items-center justify-center"
          >
            <ChatbotNavigation start={ready} />
          </motion.div>
        </div>
      </main>

      {/* Update Banner - fixed overlay at top */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={ready && showBanner ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: 0.4 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrollY > 40 ? "bg-white/80 backdrop-blur-md border-b border-slate-200/70" : ""
        }`}
        style={{ pointerEvents: ready && showBanner ? "auto" : "none" }}
      >
        <UpdateBanner />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="w-full"
      >
        <div className="h-32 lg:h-40"></div>
        <Footer />
      </motion.div>
    </div>
  );
}
