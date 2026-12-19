"use client";

import { Download, ExternalLink } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/ui/Reveal";
import { PROFILE } from "@/lib/constants/profile";

/**
 * Resume Page — the PDF is served from /public, so it is always the version in this repo.
 */
export default function ResumePage() {
  return (
    <PageLayout
      title="Resume"
      subtitle="Machine Learning Engineer — LLM systems, agentic AI and knowledge graphs."
    >
      <Reveal className="flex flex-wrap gap-3 pb-6">
        <a
          href={PROFILE.resumePdf}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-solar inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
        >
          <ExternalLink size={18} />
          Open PDF
        </a>
        <a
          href={PROFILE.resumePdf}
          download="Prabhath-Chellingi-Resume.pdf"
          className="btn-ghost inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
        >
          <Download size={18} />
          Download
        </a>
      </Reveal>

      {/* Inline preview on larger screens; phones open the PDF in their own viewer */}
      <Reveal className="hidden overflow-hidden rounded-2xl border border-line shadow-[0_20px_60px_-30px_var(--glow)] md:block">
        <iframe
          src={`${PROFILE.resumePdf}#view=FitH`}
          title="Prabhath Chellingi — Resume"
          className="h-[85vh] w-full border-0 bg-white"
        />
      </Reveal>
      <p className="text-sm text-muted md:hidden">
        Tip: &ldquo;Open PDF&rdquo; shows the resume in your phone&apos;s viewer.
      </p>
    </PageLayout>
  );
}
