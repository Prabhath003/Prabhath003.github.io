"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home } from "lucide-react";
import { UpdateBanner } from "@/components/landing/UpdateBanner";
import { Footer } from "@/components/layout/Footer";
import { PageChatNavigation } from "@/components/ui/PageChatNavigation";
import { SolarSystem } from "@/components/visuals/SolarSystem";
import { getPageQuestion } from "@/lib/utils/navigation";

interface PageLayoutProps {
  title: string;
  /** Optional one-line intro under the title */
  subtitle?: string;
  children: React.ReactNode;
}

/**
 * PageLayout Component
 * Shared shell for all inner pages: ambient sun in the corner, header (home + updates),
 * chat-style navigation, titled content card, footer.
 */
export function PageLayout({ title, subtitle, children }: PageLayoutProps) {
  const pathname = usePathname();
  const question = getPageQuestion(pathname);

  return (
    <div className="relative flex min-h-screen flex-col text-fg">
      {/* Ambient solar system, fixed behind everything */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-80">
        <SolarSystem variant="ambient" />
      </div>

      {/* Header: home button + rotating updates */}
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-line bg-bg/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Back to home"
            title="Back to home"
            className="btn-ghost flex-shrink-0 rounded-lg p-2.5"
          >
            <Home size={18} />
          </Link>
          <div className="min-w-0 flex-1">
            <UpdateBanner />
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 pt-20 sm:pt-24">
        <div className="px-4 pt-4">
          <PageChatNavigation question={question} />
        </div>

        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-96 rounded-3xl border border-line bg-surface p-5 shadow-[0_20px_60px_-30px_var(--glow)] backdrop-blur-xl sm:p-8 lg:p-12"
          >
            <header className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                <span className="text-solar">{title}</span>
              </h1>
              {subtitle && <p className="mt-3 max-w-2xl text-muted">{subtitle}</p>}
              <motion.div
                aria-hidden
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 h-px origin-left bg-gradient-to-r from-gold via-sun to-transparent"
              />
            </header>
            {children}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
