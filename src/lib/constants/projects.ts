import { Project } from "@/types";

/**
 * Projects, shown on /projects and (first five) in the footer.
 * Source: resume. Work projects are labelled with their context.
 */
export const PROJECTS: Project[] = [
  {
    id: "agentic-rag",
    title: "AgenticRAG",
    subtitle: "Autonomous Retrieval-Augmented Generation",
    description:
      "Agentic RAG framework with chunk-level traversal and document jumping that mimics human-like exploration across large corpora (10K+ docs), with adaptive context management and multi-hop reasoning — improving factual accuracy by 25%.",
    tags: ["LLM", "RAG", "Agents", "Multi-hop Reasoning", "Python"],
    year: "2025",
    context: "Open source",
    github: "https://github.com/Prabhath003/AgenticRAG",
  },
  {
    id: "inference-server",
    title: "LLM Inference Server",
    subtitle: "GPU management",
    description:
      "Open-source, GPU-optimized inference server for Hugging Face models with dynamic model offloading/loading. Acts as a central access node within MCP setups, serving 10+ concurrent GPU tasks across distributed servers — an alternative to Ollama.",
    tags: ["LLM", "GPU", "MCP", "FastAPI", "Docker"],
    year: "2025",
    context: "Open source",
    github: "https://github.com/Prabhath003/model-inference-server",
  },
  {
    id: "voice-agent",
    title: "Voice AI Agent for EdTech",
    description:
      "Low-latency voice agent for a sales platform with 1,500+ courses: real-time retrieval, sub-300ms latency and 90%+ intent accuracy in course recommendations.",
    tags: ["Voice AI", "LLM", "Retrieval", "Low latency"],
    year: "2024",
    context: "GiKA.ai",
  },
  {
    id: "agentic-planner",
    title: "Agentic Planner",
    description:
      "Agent with terminal and web access that autonomously plans, gathers data and executes analytics workflows for fintech clients, delivering insights in real time.",
    tags: ["Agents", "LLM", "Tool use", "Fintech"],
    year: "2024",
    context: "GiKA.ai",
  },
  {
    id: "kg-search",
    title: "Knowledge Graph-Powered Search",
    description:
      "Intent-based semantic search engine for an e-commerce client built on a knowledge graph, improving product retrieval accuracy. Paired with an agentic system that constructs knowledge graphs from diverse knowledge bases.",
    tags: ["Knowledge Graphs", "Neo4j", "Semantic Search", "LLM"],
    year: "2024",
    context: "GiKA.ai",
  },
  {
    id: "json-builder",
    title: "Agentic JSON Builder",
    description:
      "Autonomously fills large-scale structured forms (8,000+ keys) through context-aware retrieval, reducing manual effort by ~95%.",
    tags: ["Agents", "Structured Generation", "Retrieval"],
    year: "2024",
    context: "GiKA.ai",
  },
  {
    id: "ramayana-gpt",
    title: "RamayanaGPT",
    subtitle: "A knowledge retrieval approach",
    description:
      "Context-aware retrieval for Ramayana-based QA under Prof. Saketha Nath (IIT Hyderabad): a graph-based retrieval engine linking chunks via semantic entities and edges to reduce LLM hallucination.",
    tags: ["RAG", "Knowledge Graphs", "Prompt Tuning", "Research"],
    year: "2024",
    context: "IIT Hyderabad",
  },
  {
    id: "mixer-mlp",
    title: "Finance Time Series Forecasting",
    subtitle: "MixerMLP",
    description:
      "Adapted the MixerMLP architecture for financial time-series prediction with a novel input format for tabular data, reaching an MSE of 1.3 × 10⁻³ on benchmark datasets.",
    tags: ["Time Series", "PyTorch", "Deep Learning"],
    year: "2023",
    context: "Academic",
  },
  {
    id: "mosaic",
    title: "MOSAIC & Edge Model Compression",
    description:
      "Contributed to MOSAIC (Multi-Object Segmented Arbitrary Image Stylization, ICCV'23 workshop) and compressed Dumoulin-style CNNs for edge devices: 8x smaller, 11x fewer FLOPs.",
    tags: ["Computer Vision", "Model Compression", "Research"],
    year: "2023",
    context: "OnePlus / Oppo R&D",
  },
  {
    id: "core-ml",
    title: "Core ML from Scratch",
    description:
      "A neural network in pure NumPy with hand-written forward and backpropagation, plus image-processing utilities for warping and panorama stitching.",
    tags: ["NumPy", "Computer Vision", "Fundamentals"],
    context: "Personal",
  },
];
