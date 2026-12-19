import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Background, education and research of Prabhath Chellingi.",
  alternates: { canonical: "/about/" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
