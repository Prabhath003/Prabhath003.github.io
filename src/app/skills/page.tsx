"use client";

import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/ui/Reveal";
import { SKILLS } from "@/lib/constants/skills";

/**
 * Skills Page (source: resume)
 */
export default function SkillsPage() {
  return (
    <PageLayout title="Technical Skills">
      <div className="space-y-8">
        {SKILLS.map((group, gi) => (
          <Reveal key={group.category} delay={gi * 0.04}>
            <h2 className="mb-4 text-lg font-bold text-fg">{group.category}</h2>
            <motion.ul
              className="flex flex-wrap gap-2 sm:gap-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ visible: { transition: { staggerChildren: 0.04 } } }}
            >
              {group.skills.map((skill) => (
                <motion.li
                  key={skill}
                  variants={{
                    hidden: { opacity: 0, scale: 0.8 },
                    visible: { opacity: 1, scale: 1 },
                  }}
                  className="chip rounded-full px-3 py-1.5 text-xs font-semibold sm:px-4 sm:py-2 sm:text-sm"
                >
                  {skill}
                </motion.li>
              ))}
            </motion.ul>
          </Reveal>
        ))}
      </div>
    </PageLayout>
  );
}
