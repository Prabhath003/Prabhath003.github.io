import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description: "Professional experience at GiKA.ai, OnePlus/Oppo R&D and IIT Hyderabad.",
  alternates: { canonical: "/experience/" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
