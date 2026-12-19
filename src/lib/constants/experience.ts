import { Experience } from "@/types";

/**
 * Work experience, newest first. Source: resume (public/Prabhath-Chellingi-Resume.pdf).
 */
export const EXPERIENCE: Experience[] = [
  {
    company: "Stealth Startup — GiKA.ai",
    summary:
      "Building agentic AI, LLM fine-tuning and knowledge-graph systems that bridge research and commercial products.",
    roles: [
      {
        title: "Founding ML Engineer",
        period: "Jun 2024 – Present",
        highlights: [
          "Built an Agentic Planner with terminal and web access that autonomously plans, gathers data and runs analytics workflows for fintech clients, delivering insights in real time.",
          "Created an Agentic JSON Builder that fills large-scale structured forms (8,000+ keys) through context-aware retrieval, cutting manual effort by ~95%.",
          "Built a low-latency Voice AI Agent for an edtech sales platform with 1,500+ courses: real-time retrieval, sub-300ms latency and 90%+ intent accuracy in course recommendations.",
          "Fine-tuned Small Language Models (LLaMA3.1-8B, Gemma2-9B) to comprehend and reason over knowledge-graph ontologies.",
          "Developed an agentic LLM system that constructs knowledge graphs from diverse knowledge bases.",
          "Designed a full-stack product enrichment pipeline that uses LLMs and web data to augment any product database.",
          "Engineered a knowledge-graph-powered search engine for an e-commerce client, enabling intent-based semantic search with better product retrieval accuracy.",
          "Built a universal HTML parser that converts web pages into structured Markdown and JSON.",
          "Developed a web crawler on Playwright and Selenium with JavaScript rendering and click/hover interactions, at ~20s per page.",
        ],
      },
      {
        title: "ML Intern",
        period: "Mar 2024 – Jun 2024",
        highlights: [
          "Researched and implemented coreference resolution and entity linking pipelines (GPT-4, LLaMA3, SpanBERT, LingMess) to validate Knowledge Graphs over vector databases in RAG systems.",
        ],
      },
    ],
  },
  {
    company: "OnePlus / Oppo (OPLUS) Mobiles India R&D",
    roles: [
      {
        title: "Innovation Research Intern",
        period: "Jan 2023 – Jun 2023",
        highlights: [
          "Contributed to MOSAIC (Multi-Object Segmented Arbitrary Image Stylization), accepted at the ICCV'23 workshop; ran extensive ablations on ITNet, StyTr2 and HDRNet.",
          "Compressed Dumoulin-style CNNs for edge deployment: 8x smaller and 11x fewer FLOPs.",
          "Developed ODASH, a debugging tool for R&D teams: a full-stack web app with KNN search over log embeddings.",
        ],
      },
    ],
  },
  {
    company: "Personifwy",
    roles: [
      {
        title: "AI Intern Trainee",
        period: "Jan 2022 – Mar 2022",
        highlights: [
          "Delivered end-to-end ML projects in image processing and NLP — news classification, handwritten digit recognition and fashion object detection — with CNNs, OpenCV, scikit-learn and TensorFlow.",
        ],
      },
    ],
  },
];
