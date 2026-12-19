import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "ML projects: agentic RAG, voice AI agents, knowledge-graph search, LLM inference.",
  alternates: { canonical: "/projects/" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
