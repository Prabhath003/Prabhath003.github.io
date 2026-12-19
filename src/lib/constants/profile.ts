import { Achievement, Education } from "@/types";

/**
 * Headline, education, achievements and leadership. Source: resume.
 */
export const PROFILE = {
  name: "Prabhath Chellingi",
  role: "Machine Learning Engineer",
  focus: "LLM Systems • Agentic AI • Knowledge Graphs",
  current: "Founding ML Engineer at GiKA.ai",
  resumePdf: "/Prabhath-Chellingi-Resume.pdf",
} as const;

export const EDUCATION: Education[] = [
  {
    school: "Indian Institute of Technology, Hyderabad",
    degree: "B.Tech. in Computer Science and Engineering",
    grade: "8.52",
    period: "2020 – 2024",
  },
  {
    school: "Indian Institute of Technology, Hyderabad",
    degree: "Minor in Entrepreneurship",
    grade: "8.92",
    period: "2022 – 2024",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  { title: "ICCV'23 Workshop Paper", detail: "Contributed to the MOSAIC project", year: "2023" },
  { title: "IBM Statistics 101 Badge", detail: "IBM Developer Skills Network", year: "2022" },
  { title: "Top 5 Finalist", detail: "Novus X.0 Electronic Prototype Competition", year: "2021" },
  { title: "JEE Advanced AIR 1689", detail: "JEE Mains AIR 2345", year: "2020" },
];

export const LEADERSHIP: string[] = [
  "Core Member — Robotix (IITH Robotics Club)",
  "Publicity Volunteer — Elan & Envision (IITH Tech Fest)",
];
