import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Prabhath Chellingi or book a meeting.",
  alternates: { canonical: "/contact/" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
