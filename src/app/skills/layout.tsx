import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
  description: "Technical skills across LLMs, RAG, knowledge graphs, MLOps and software engineering.",
  alternates: { canonical: "/skills/" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
