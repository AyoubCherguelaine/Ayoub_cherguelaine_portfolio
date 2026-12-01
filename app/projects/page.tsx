import type { Metadata } from "next"

import ProjectCatalog from "@/components/project-catalog"
import { projects } from "@/lib/portfolio-data"
import { absoluteUrl } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Projects",
  description: "Browse Ayoub Cherguelaine’s projects in applied AI, data engineering, and software.",
  alternates: { canonical: absoluteUrl("/projects") },
}

const catalogLabels: Partial<Record<string, { format: string; category: string }>> = {
  "qatari-legal-ai": { format: "Research workspace", category: "Legal AI" },
  "doctool-document-ai": { format: "Web platform", category: "Document AI" },
  "mustashar-data-platform": { format: "Data platform", category: "AI agents" },
  "ocr-service": { format: "Open-source API", category: "Document AI" },
  "drive-like-document-platform": { format: "Web application", category: "Document management" },
  "lc-management-app": { format: "Operations platform", category: "Trade finance" },
  "saudi-arabic-dialect-models": { format: "Language models", category: "Arabic NLP" },
  "lfm-coding-agent": { format: "Fine-tuned model", category: "Coding agents" },
  "ai-legal-assistant": { format: "Agent service", category: "Legal AI" },
  "insurance-success-predictor": { format: "Assessment platform", category: "Insurance AI" },
  "chat-with-database": { format: "Analytics workspace", category: "AI agents" },
  "bart-mnli-cnn-news": { format: "Classification model", category: "Applied NLP" },
  "bert-arxiv-metadata": { format: "Fine-tuned model", category: "Applied NLP" },
  "company-document-dataset-v2": { format: "Public dataset", category: "Document AI" },
  "noble-spending": { format: "Web application", category: "Personal finance" },
}

export default function ProjectsPage() {
  const catalog = projects
    .slice()
    .sort((a, b) =>
      Number(b.visibility === "featured") - Number(a.visibility === "featured")
      || (a.priority ?? Number.MAX_SAFE_INTEGER) - (b.priority ?? Number.MAX_SAFE_INTEGER),
    )
    .map(({ id, title, summary, coverImage, tags }) => ({ id, title, summary, coverImage, tags, ...catalogLabels[id] }))

  return (
    <main className="project-showcase portfolio-inner catalog-page min-h-screen">
      <div className="mx-auto max-w-[1624px]">
        <header className="inner-heading hero-rise">
          <h1 className="project-display">Project Showcase</h1>
          <p>Explore case studies in applied AI, data engineering, and software.</p>
        </header>
        <ProjectCatalog projects={catalog} />
      </div>
    </main>
  )
}
