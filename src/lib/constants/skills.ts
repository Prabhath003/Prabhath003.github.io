import { SkillGroup } from "@/types";

/**
 * Technical skills. Source: resume, plus focus areas drawn from the work described there.
 */
export const SKILLS: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "C++", "Java", "JavaScript", "SQL", "HTML/CSS"],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["PyTorch", "TensorFlow", "Flask", "Celery", "OpenCV", "ROS", "FastAPI"],
  },
  {
    category: "Tools & Platforms",
    skills: ["Git", "Docker", "pgAdmin4", "Android Studio", "OpenSearch", "Neo4j", "Playwright", "MongoDB"],
  },
  {
    category: "LLM Tooling",
    skills: ["Hugging Face", "LangChain", "vLLM", "BitsAndBytes", "Linux Shell Scripting"],
  },
  {
    category: "Focus Areas",
    skills: [
      "LLM Fine-tuning",
      "Agentic AI",
      "Retrieval-Augmented Generation",
      "Knowledge Graphs",
      "Semantic Search",
      "Coreference Resolution",
      "Entity Linking",
      "Voice AI",
      "Model Compression",
    ],
  },
];
