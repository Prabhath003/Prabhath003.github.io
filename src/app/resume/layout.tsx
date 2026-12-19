import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description: "View or download Prabhath Chellingi's resume.",
  alternates: { canonical: "/resume/" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
