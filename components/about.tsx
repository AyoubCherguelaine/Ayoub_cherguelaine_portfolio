import type { CSSProperties } from "react"
import Link from "next/link"
import { FileText, Bot, Database, ChevronRight } from "lucide-react"
import { RollingLabel } from "@/components/motion/rolling-label"
import { profileSnapshot } from "@/lib/portfolio-data"

const services = [
  {
    title: "Document AI",
    description: "Convert scanned Arabic and English PDFs into structured, schema-checked data with evidence from the original document.",
    icon: FileText,
    tags: ["OCR", "Extraction", "Validation"],
    links: [
      { href: "/projects/doctool-document-ai", label: "DOCTool" },
      { href: "/projects/company-document-dataset-v2", label: "353,580-document dataset" },
    ],
  },
  {
    title: "AI Agents",
    description: "Build retrieval, reasoning, and decision agents that cite their sources for legal, insurance, and compliance workflows.",
    icon: Bot,
    tags: ["Retrieval", "Reasoning", "Citations"],
    links: [
      { href: "/projects/insurance-success-predictor", label: "JURAI" },
      { href: "/projects/mustashar-data-platform", label: "Mustashar" },
    ],
  },
  {
    title: "Data Engineering",
    description: "Build scraping, ETL, and validation pipelines. At Paseetah, the real-estate pipelines processed 10M+ records at 99% accuracy.",
    icon: Database,
    tags: ["ETL", "Scraping", "Data Quality"],
    links: [{ href: "#experience", label: "Paseetah experience" }],
  },
]

const approach = [
  { text: "My work includes", accent: false },
  { text: "Arabic and English document AI", accent: true },
  { text: "for legal, insurance, and trade finance teams.", accent: false },
].flatMap(({ text, accent }) => text.split(" ").map((word) => ({ word, accent })))

export default function About({ github }: { github: typeof profileSnapshot.github }) {
  return (
    <section id="about" className="section-anchor about-section" aria-labelledby="about-heading">
      <div className="about-intro">
        <p>I build <em>AI agents and tools</em> that automate workflows and help teams work with their data.</p>
        <p className="about-approach">
          {approach.map(({ word, accent }, index) => (
            <span key={index} style={{ "--word-index": index } as CSSProperties}>
              {accent ? <em>{word}</em> : word}{" "}
            </span>
          ))}
        </p>
        <dl className="about-stats">
          <div><dt>Public repositories</dt><dd>{github.publicRepos}</dd></div>
          <div><dt>Hugging Face models</dt><dd>{profileSnapshot.huggingFace.publicModels}</dd></div>
          <div><dt>Public datasets</dt><dd>{profileSnapshot.huggingFace.publicDatasets}</dd></div>
        </dl>
      </div>
      <div className="services-layout">
        <header className="section-heading services-heading">
          <span className="eyebrow">What I do</span>
          <h2 id="about-heading">Applied AI<br />services</h2>
          <a className="primary-action" href="#contact"><RollingLabel>Get in touch</RollingLabel></a>
        </header>
        <div className="about-services">
          {services.map(({ title, description, icon: Icon, tags, links }) => (
            <article key={title} className="service-card">
              <header>
                <h3>{title}</h3>
                <span className="portfolio-mark"><Icon size={20} aria-hidden="true" /></span>
              </header>
              <p>{description}</p>
              <ul className="service-tags" aria-label={`${title} focus areas`}>
                {tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <div className="service-links">
                {links.map(({ href, label }) => (
                  <Link key={href} href={href}><ChevronRight size={14} aria-hidden="true" />{label}</Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
