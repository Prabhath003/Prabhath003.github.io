"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/ui/Reveal";
import { EXPERIENCE } from "@/lib/constants/experience";

/**
 * Experience Page — an orbit-style timeline (source: resume)
 */
export default function ExperiencePage() {
  return (
    <PageLayout title="Professional Experience">
      <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-8">
        {EXPERIENCE.map((exp, idx) => (
          <li key={exp.company} className="relative">
            {/* timeline node: a small sun */}
            <span
              aria-hidden
              className="corona-pulse absolute -left-[33px] top-1.5 h-4 w-4 rounded-full border-2 border-bg bg-gradient-to-br from-gold to-sun sm:-left-[41px]"
            />
            <Reveal delay={idx * 0.05}>
              <h2 className="text-xl font-bold text-fg">{exp.company}</h2>
              {exp.summary && <p className="mt-1 text-sm text-muted">{exp.summary}</p>}

              <div className="mt-4 space-y-4">
                {exp.roles.map((role) => (
                  <div key={role.title} className="solar-card rounded-xl p-4 sm:p-5">
                    <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-semibold text-sun">{role.title}</h3>
                      <span className="text-sm font-medium text-muted sm:whitespace-nowrap">{role.period}</span>
                    </div>
                    <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-gold">
                      {role.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </PageLayout>
  );
}
