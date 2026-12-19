"use client";

import { Award, GraduationCap, Sparkles, Users } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/ui/Reveal";
import { ACHIEVEMENTS, EDUCATION, LEADERSHIP } from "@/lib/constants/profile";

const WHAT_I_DO = [
  "Build agentic AI systems that plan, use tools (terminal, web) and act autonomously",
  "Fine-tune Small Language Models to reason over knowledge-graph ontologies",
  "Design RAG systems and knowledge-graph-powered semantic search",
  "Ship low-latency voice AI and GPU-efficient inference pipelines",
  "Research coreference resolution and entity linking for knowledge-aware retrieval",
];

function SectionTitle({ icon: Icon, children }: { icon: typeof Award; children: React.ReactNode }) {
  return (
    <h2 className="mb-4 mt-10 flex items-center gap-2 text-xl font-bold text-fg">
      <Icon size={20} className="text-sun" />
      {children}
    </h2>
  );
}

/**
 * About Page — background, education, achievements and leadership (source: resume)
 */
export default function AboutPage() {
  return (
    <PageLayout title="About Me">
      <Reveal className="space-y-4 text-lg leading-relaxed text-muted">
        <p>
          I&apos;m a <strong className="text-fg">Machine Learning Engineer</strong> working on{" "}
          <strong className="text-fg">LLM systems</strong>, <strong className="text-fg">agentic AI</strong> and{" "}
          <strong className="text-fg">knowledge graphs</strong>. As a{" "}
          <strong className="text-fg">Founding ML Engineer at GiKA.ai</strong>, I build agents that plan and act
          with real tools, fine-tune small language models for knowledge-aware reasoning, and design
          graph-augmented retrieval that reduces hallucinations.
        </p>
        <p>
          Before that I did computer-vision research at OnePlus/Oppo R&amp;D, where I contributed to an ICCV&apos;23
          workshop paper and compressed models 8x for edge devices. I care about AI that is trustworthy,
          interpretable and efficient enough to ship.
        </p>
      </Reveal>

      <Reveal>
        <SectionTitle icon={Sparkles}>What I Do</SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-2">
          {WHAT_I_DO.map((item) => (
            <li key={item} className="solar-card rounded-xl p-4 text-sm text-muted">
              {item}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <SectionTitle icon={GraduationCap}>Education</SectionTitle>
        <div className="space-y-3">
          {EDUCATION.map((e) => (
            <div key={e.degree} className="solar-card flex flex-col gap-1 rounded-xl p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-fg">{e.degree}</p>
                <p className="text-sm text-muted">{e.school} · Grade {e.grade}</p>
              </div>
              <span className="text-sm font-medium text-sun">{e.period}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <SectionTitle icon={Award}>Achievements</SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-2">
          {ACHIEVEMENTS.map((a) => (
            <li key={a.title} className="solar-card rounded-xl p-4">
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold text-fg">{a.title}</p>
                <span className="chip rounded-full px-2 py-0.5 text-xs">{a.year}</span>
              </div>
              <p className="mt-1 text-sm text-muted">{a.detail}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <SectionTitle icon={Users}>Leadership</SectionTitle>
        <ul className="list-disc space-y-2 pl-5 text-muted marker:text-sun">
          {LEADERSHIP.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </Reveal>
    </PageLayout>
  );
}
