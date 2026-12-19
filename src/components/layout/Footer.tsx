"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  Twitter,
  Instagram,
  ArrowRight,
  Code2,
  BookOpen,
  FileText,
} from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants/contact";
import { PROJECTS } from "@/lib/constants/projects";
import { BLOGS } from "@/lib/constants/blogs";
import { cn } from "@/lib/utils/cn";

/**
 * Footer Component
 * Displays contact information, featured projects, and blog titles
 * Located at the bottom of the page (requires scrolling to view)
 */
export function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const socialLinks: { icon: LucideIcon; label: string; href: string; color: string }[] = [
    {
      icon: Mail,
      label: "Email",
      href: `mailto:${CONTACT_INFO.email}`,
      color: "hover:text-flare",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: CONTACT_INFO.linkedin,
      color: "hover:text-sun",
    },
    {
      icon: Github,
      label: "GitHub",
      href: CONTACT_INFO.github,
      color: "hover:text-sun",
    },
    ...(CONTACT_INFO.twitter
      ? [
          {
            icon: Twitter,
            label: "X (Twitter)",
            href: CONTACT_INFO.twitter,
            color: "hover:text-sun",
          },
        ]
      : []),
    ...(CONTACT_INFO.instagram
      ? [
          {
            icon: Instagram,
            label: "Instagram",
            href: CONTACT_INFO.instagram,
            color: "hover:text-flare",
          },
        ]
      : []),
  ];

  // Only list articles that are actually published (have a link)
  const publishedBlogs = BLOGS.filter((blog) => blog.link);

  return (
    <footer className="relative z-10 border-t border-line bg-surface backdrop-blur-md">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className={cn("grid gap-12", publishedBlogs.length > 0 ? "md:grid-cols-3" : "md:grid-cols-2")}>
          {/* Contact Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-fg">Get In Touch</h3>
              <p className="mt-2 text-sm text-muted">
                Let&apos;s collaborate on AI and ML projects that make a real impact.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  {...(social.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-lg",
                    "bg-surface-strong border border-line transition-all duration-200",
                    "hover:shadow-md",
                    social.color
                  )}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>

            {/* Email highlight */}
            <div className="rounded-lg bg-sun-soft p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Email
              </p>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="mt-1 break-all text-sm font-semibold text-sun hover:underline"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
          </motion.div>

          {/* Featured Projects */}
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="flex items-center gap-2">
              <Code2 size={20} className="text-sun" />
              <h3 className="text-lg font-bold text-fg">Featured Projects</h3>
            </div>
            <ul className="space-y-2">
              {PROJECTS.slice(0, 5).map((project) => (
                <li key={project.id}>
                  <Link
                    href={`/projects/#project-${project.id}`}
                    className="group flex items-start gap-2 text-sm transition-colors duration-200 hover:text-sun"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold group-hover:bg-sun" />
                    <span className="leading-relaxed text-muted group-hover:text-sun">
                      {project.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/projects"
              className={cn(
                "inline-flex items-center gap-2 text-sm font-semibold text-sun",
                "hover:gap-3 transition-all duration-200"
              )}
            >
              View all projects
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Latest Articles - shown once at least one article has a link */}
          {publishedBlogs.length > 0 && (
            <motion.div variants={itemVariants} className="space-y-4">
              <div className="flex items-center gap-2">
                <BookOpen size={20} className="text-sun" />
                <h3 className="text-lg font-bold text-fg">Latest Articles</h3>
              </div>
              <ul className="space-y-2">
                {publishedBlogs.slice(0, 5).map((blog) => (
                  <li key={blog.id}>
                    <a
                      href={blog.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-2 text-sm transition-colors duration-200 hover:text-sun"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold group-hover:bg-sun" />
                      <span className="leading-relaxed text-muted group-hover:text-sun">
                        {blog.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-line" />

        {/* Bottom */}
        <motion.div variants={itemVariants} className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Prabhath Chellingi · Built under the sun ☀️
          </p>
          <div className="flex gap-6">
            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-sun transition-colors"
            >
              <FileText size={14} />
              Resume
            </Link>
            <Link
              href="/contact"
              className="text-sm text-muted hover:text-sun transition-colors"
            >
              Contact
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
