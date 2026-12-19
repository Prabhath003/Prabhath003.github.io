"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home } from "lucide-react";
import { UpdateBanner } from "@/components/landing/UpdateBanner";
import { Footer } from "@/components/layout/Footer";
import { PageChatNavigation } from "@/components/ui/PageChatNavigation";
import { getPageQuestion } from "@/lib/utils/navigation";
import { cn } from "@/lib/utils/cn";

interface PageLayoutProps {
  title: string;
  children: React.ReactNode;
}

/**
 * PageLayout Component
 * Shared layout for all portfolio pages
 * Includes: Header (home button + update banner), Chat Navigation, Title, Content Area, Footer
 */
export function PageLayout({ title, children }: PageLayoutProps) {
  const pathname = usePathname();
  const question = getPageQuestion(pathname);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900">
      {/* Header: home button + rotating updates */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Back to home"
            title="Back to home"
            className="flex-shrink-0 rounded-lg border border-slate-200 bg-white p-2.5 shadow-sm transition-all hover:border-slate-300 hover:shadow-md"
          >
            <Home size={18} className="text-slate-700" />
          </Link>
          <div className="min-w-0 flex-1">
            <UpdateBanner />
          </div>
        </div>
      </header>

      {/* Main Content Area with padding for the fixed header */}
      <main className="flex-1 pt-20 sm:pt-24">
        {/* Chat Navigation */}
        <div className="px-4 pt-4">
          <PageChatNavigation question={question} />
        </div>

        {/* Content Box */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={cn(
              "rounded-2xl backdrop-blur-sm bg-white/50 border border-slate-200",
              "p-5 sm:p-8 lg:p-12 min-h-96"
            )}
          >
            <h1 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                {title}
              </span>
            </h1>
            {children}
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
