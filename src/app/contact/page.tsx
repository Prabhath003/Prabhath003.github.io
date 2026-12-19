"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import Script from "next/script";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Mail, Linkedin, Github, Twitter, Instagram, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants/contact";
import { cn } from "@/lib/utils/cn";

/**
 * Contact Page
 * Contact information and social links
 */
export default function ContactPage() {
  const contactMethods: { icon: LucideIcon; label: string; value: string; href: string; color: string }[] = [
    {
      icon: Mail,
      label: "Email",
      value: CONTACT_INFO.email,
      href: `mailto:${CONTACT_INFO.email}`,
      color: "text-sun bg-sun-soft",
    },
    {
      icon: Phone,
      label: "Phone",
      value: CONTACT_INFO.phone,
      href: `tel:${CONTACT_INFO.phone}`,
      color: "text-sun bg-sun-soft",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect with me",
      href: CONTACT_INFO.linkedin,
      color: "text-sun bg-sun-soft",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "View my code",
      href: CONTACT_INFO.github,
      color: "text-sun bg-sun-soft",
    },
    ...(CONTACT_INFO.twitter
      ? [
          {
            icon: Twitter,
            label: "X (Twitter)",
            value: "@prabha003ch",
            href: CONTACT_INFO.twitter,
            color: "text-sun bg-sun-soft",
          },
        ]
      : []),
    ...(CONTACT_INFO.instagram
      ? [
          {
            icon: Instagram,
            label: "Instagram",
            value: "@ai.byprabhath",
            href: CONTACT_INFO.instagram,
            color: "text-sun bg-sun-soft",
          },
        ]
      : []),
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <PageLayout title="Get In Touch">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Contact Message */}
        <motion.div variants={itemVariants}>
          <p className="text-lg text-muted leading-relaxed mb-8">
            I&apos;m always interested in hearing about new projects and opportunities. Feel free to reach out through any of the channels below!
          </p>
        </motion.div>

        {/* Contact Methods Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {contactMethods.map((method) => {
            const Icon = method.icon;
            return (
              <motion.a
                key={method.label}
                variants={itemVariants}
                href={method.href}
                {...(method.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={cn(
                  "solar-card group flex min-w-0 items-center gap-4 rounded-xl p-4 sm:p-6"
                )}
              >
                <div
                  className={cn(
                    "p-3 rounded-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110",
                    method.color
                  )}
                >
                  <Icon size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-muted uppercase tracking-wide">
                    {method.label}
                  </h3>
                  <p className="text-fg font-medium mt-1 break-words">
                    {method.value}
                  </p>
                </div>
                <span className="text-xl text-sun transition-transform group-hover:translate-x-1" aria-hidden>
                  →
                </span>
              </motion.a>
            );
          })}
        </motion.div>

        {/* Calendly Scheduling */}
        <motion.div
          variants={itemVariants}
          className="mt-12 pt-8 border-t border-line"
        >
          <h3 className="text-lg font-bold text-fg mb-6">
            Schedule a Meeting
          </h3>
          <div
            className="calendly-inline-widget overflow-hidden rounded-xl border border-line bg-white"
            data-url={CONTACT_INFO.calendly}
            style={{ minWidth: "280px", height: "720px" }}
            suppressHydrationWarning
          ></div>
          <Script
            src="https://assets.calendly.com/assets/external/widget.js"
            strategy="lazyOnload"
          />
          <p className="mt-3 text-sm text-muted">
            Calendar not loading?{" "}
            <a
              href={CONTACT_INFO.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sun hover:underline"
            >
              Open the booking page
            </a>
            .
          </p>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          variants={itemVariants}
          className="mt-12 pt-8 border-t border-line"
        >
          <h3 className="text-lg font-bold text-fg mb-4">
            Interested in collaboration?
          </h3>
          <p className="text-muted leading-relaxed">
            Whether you have a project in mind, want to discuss AI solutions, or just want to chat about the latest developments in ML and AI, I&apos;d love to hear from you!
          </p>
        </motion.div>
      </motion.div>
    </PageLayout>
  );
}
