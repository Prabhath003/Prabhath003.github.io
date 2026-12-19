"use client";

import { useState } from "react";
import { motion, easeOut } from "framer-motion";
import Link from "next/link";
import { FileText } from "lucide-react";
import { useTypedSequence } from "@/lib/hooks/useTypedSequence";
import { cn } from "@/lib/utils/cn";

const TEXTS = [
  "Building Trustworthy AI",
  "Prabhath Chellingi",
  "ML Research Engineer",
  "LLM fine-tuning • Agentic AI • Knowledge Graphs",
  "Founding ML Engineer at GiKA.ai, building LLM systems, autonomous agents, voice AI and knowledge-graph search.",
] as const;

interface IntroSectionProps {
  /** Typing begins once the section is visible */
  start?: boolean;
}

function Cursor({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("ml-1 inline-block w-1 animate-pulse bg-blue-600 align-middle", className)}
    />
  );
}

/**
 * IntroSection Component
 * Introduction and tagline with profile image, typed out line by line.
 * The full text is always in the accessible name / SSR output via sr-only copies.
 */
export function IntroSection({ start = true }: IntroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const { parts, activeIndex } = useTypedSequence(TEXTS, {
    speed: 20,
    enabled: start,
  });
  const [heading, name, role, tagline, intro] = parts;
  const typing = (i: number) => start && activeIndex === i;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: easeOut },
    },
  };

  const buttonBase =
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold transition-all duration-200 hover:scale-105 active:scale-95";

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate={start ? "visible" : "hidden"}
      className={cn(
        "backdrop-blur-sm bg-white/8 rounded-lg",
        "flex flex-col justify-center gap-4 px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16",
        "w-full max-w-lg"
      )}
    >
      {/* Tagline heading */}
      <motion.div variants={itemVariants} className="w-full text-left">
        <p
          className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl min-h-[2.2em]"
          aria-label={TEXTS[0]}
        >
          <span
            aria-hidden
            className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent"
          >
            {heading}
          </span>
          {typing(0) && <Cursor className="h-8" />}
        </p>
      </motion.div>

      {/* Name with Image */}
      <motion.div variants={itemVariants} className="flex items-center justify-start gap-4 w-full">
        <div className="h-20 w-20 flex-shrink-0 rounded-full bg-gradient-to-br from-blue-200 via-purple-200 to-cyan-200 overflow-hidden border-2 border-white/40 shadow-lg flex items-center justify-center">
          {imageFailed ? (
            <span className="text-3xl" aria-hidden>
              👨‍💻
            </span>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
            <img
              src="/profile.png"
              alt="Prabhath Chellingi"
              width={80}
              height={80}
              className="h-full w-full object-cover"
              onError={() => setImageFailed(true)}
            />
          )}
        </div>

        <div className="flex flex-col min-h-[4em] justify-center">
          <h1 className="text-2xl font-bold sm:text-3xl" aria-label={TEXTS[1]}>
            <span
              aria-hidden
              className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              {name}
            </span>
            {typing(1) && <Cursor className="h-6" />}
          </h1>
          <p className="text-lg font-semibold text-slate-700 sm:text-xl min-h-[1.5em]" aria-label={TEXTS[2]}>
            <span aria-hidden>{role}</span>
            {typing(2) && <Cursor className="h-5" />}
          </p>
        </div>
      </motion.div>

      {/* Focus areas */}
      <motion.p
        variants={itemVariants}
        className="text-sm font-medium text-cyan-700 sm:text-base w-full text-left min-h-[1.5em]"
        aria-label={TEXTS[3]}
      >
        <span aria-hidden>{tagline}</span>
        {typing(3) && <Cursor className="h-4" />}
      </motion.p>

      {/* Brief introduction */}
      <motion.p
        variants={itemVariants}
        className="text-sm leading-relaxed text-slate-700 min-h-[4.5em] w-full text-left"
        aria-label={TEXTS[4]}
      >
        <span aria-hidden>{intro}</span>
        {typing(4) && <Cursor className="h-4" />}
      </motion.p>

      {/* CTA */}
      <motion.div variants={itemVariants} className="flex flex-wrap gap-3 pt-2 w-full justify-start">
        <Link
          href="/projects"
          className={cn(
            buttonBase,
            "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg"
          )}
        >
          My Work
        </Link>
        <Link
          href="/resume"
          className={cn(
            buttonBase,
            "bg-white/70 text-slate-800 border border-slate-300 hover:border-slate-500 hover:shadow-md"
          )}
        >
          <FileText size={16} />
          Resume
        </Link>
        <Link
          href="/contact"
          className={cn(
            buttonBase,
            "bg-transparent text-slate-700 border border-slate-300 hover:border-slate-500 hover:shadow-md"
          )}
        >
          Contact
        </Link>
      </motion.div>
    </motion.div>
  );
}
