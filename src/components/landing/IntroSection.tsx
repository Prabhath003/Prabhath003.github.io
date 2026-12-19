"use client";

import { useState } from "react";
import { motion, easeOut } from "framer-motion";
import Link from "next/link";
import { FileText, Sparkles } from "lucide-react";
import { useTypedSequence } from "@/lib/hooks/useTypedSequence";
import { PROFILE } from "@/lib/constants/profile";
import { cn } from "@/lib/utils/cn";

const TEXTS = [
  "Building Trustworthy AI",
  PROFILE.name,
  PROFILE.role,
  PROFILE.focus,
  "Founding ML Engineer at GiKA.ai — building agentic planners, voice AI, fine-tuned SLMs and knowledge-graph search.",
] as const;

interface IntroSectionProps {
  /** Typing begins once the section is visible */
  start?: boolean;
}

/**
 * IntroSection Component
 * Introduction typed out line by line, with an orbiting profile photo.
 * Each line carries its full text as aria-label so screen readers and crawlers get it at once.
 */
export function IntroSection({ start = true }: IntroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const { parts, activeIndex } = useTypedSequence(TEXTS, {
    speed: 20,
    enabled: start,
  });
  const [heading, name, role, tagline, intro] = parts;
  const caret = (i: number, h: string) =>
    start && activeIndex === i ? <span className={cn("caret", h)} aria-hidden /> : null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate={start ? "visible" : "hidden"}
      className="flex w-full max-w-lg flex-col justify-center gap-4 px-5 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
    >
      <motion.div variants={itemVariants}>
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
          </span>
          {PROFILE.current}
        </span>
      </motion.div>

      {/* Tagline heading */}
      <motion.div variants={itemVariants} className="w-full text-left">
        <p
          className="min-h-[2.3em] text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
          aria-label={TEXTS[0]}
        >
          <span aria-hidden className="text-solar">{heading}</span>
          {caret(0, "h-9 sm:h-11")}
        </p>
      </motion.div>

      {/* Name with orbiting photo */}
      <motion.div variants={itemVariants} className="flex w-full items-center gap-6">
        <div className="relative m-3 h-20 w-20 flex-shrink-0 sm:h-24 sm:w-24">
          <span className="orbit" aria-hidden />
          <span className="orbit orbit-2" aria-hidden />
          <div className="corona-pulse relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border-2 border-gold/60 bg-gradient-to-br from-gold/30 via-sun/20 to-flare/20">
            {imageFailed ? (
              <span className="text-3xl" aria-hidden>👨‍💻</span>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
              <img
                src="/profile.webp"
                alt={PROFILE.name}
                width={96}
                height={96}
                className="h-full w-full object-cover"
                onError={() => setImageFailed(true)}
              />
            )}
          </div>
        </div>

        <div className="flex min-h-[4em] flex-col justify-center">
          <h1 className="text-2xl font-bold text-fg sm:text-3xl" aria-label={TEXTS[1]}>
            <span aria-hidden>{name}</span>
            {caret(1, "h-6")}
          </h1>
          <p className="min-h-[1.5em] text-lg font-semibold text-sun sm:text-xl" aria-label={TEXTS[2]}>
            <span aria-hidden>{role}</span>
            {caret(2, "h-5")}
          </p>
        </div>
      </motion.div>

      <motion.p
        variants={itemVariants}
        className="min-h-[1.5em] w-full text-left text-sm font-medium text-muted sm:text-base"
        aria-label={TEXTS[3]}
      >
        <span aria-hidden>{tagline}</span>
        {caret(3, "h-4")}
      </motion.p>

      <motion.p
        variants={itemVariants}
        className="min-h-[4.5em] w-full text-left text-sm leading-relaxed text-muted"
        aria-label={TEXTS[4]}
      >
        <span aria-hidden>{intro}</span>
        {caret(4, "h-4")}
      </motion.p>

      {/* CTA */}
      <motion.div variants={itemVariants} className="flex w-full flex-wrap gap-3 pt-2">
        <Link href="/projects" className="btn-solar inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold">
          <Sparkles size={16} />
          My Work
        </Link>
        <Link href="/resume" className="btn-ghost inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold">
          <FileText size={16} />
          Resume
        </Link>
        <Link href="/contact" className="btn-ghost inline-flex items-center rounded-lg px-5 py-2.5 text-sm font-semibold">
          Contact
        </Link>
      </motion.div>
    </motion.div>
  );
}
