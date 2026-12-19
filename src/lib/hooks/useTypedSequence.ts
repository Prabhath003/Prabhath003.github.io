import { useEffect, useState } from "react";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

interface Options {
  /** Milliseconds per character */
  speed?: number;
  /** Typing only starts once this is true */
  enabled?: boolean;
}

/**
 * Types several strings one after another, character by character.
 * Returns the visible part of each string and the index of the one being typed.
 * Users who prefer reduced motion get the full text at once.
 */
export function useTypedSequence(
  texts: readonly string[],
  { speed = 30, enabled = true }: Options = {}
) {
  const total = texts.reduce((sum, t) => sum + t.length, 0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!enabled || count >= total) return;
    const step = prefersReducedMotion() ? total : 1;
    const timer = setTimeout(
      () => setCount((c) => Math.min(total, c + step)),
      speed
    );
    return () => clearTimeout(timer);
  }, [count, total, speed, enabled]);

  const parts = texts.map((t, i) => {
    const offset = texts.slice(0, i).reduce((sum, prev) => sum + prev.length, 0);
    return t.slice(0, Math.max(0, count - offset));
  });
  const activeIndex = parts.findIndex((p, i) => p.length < texts[i].length);

  return { parts, activeIndex, done: count >= total };
}
