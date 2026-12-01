import ProjectCarousel, { type FeaturedProject } from "@/components/project-carousel"
import { getProjectById } from "@/lib/portfolio-data"

const featured: Array<Omit<FeaturedProject, "image"> & { image?: string }> = [
  {
    id: "doctool-document-ai",
    title: "DOCTool",
    category: "Document AI",
    summary: "Extract structured data from Arabic and English invoices, contracts, and forms. Review results against the original document or connect the workflow through the API.",
    imageAlt: "DOCTool invoice playground with an extraction schema and structured JSON output",
  },
  {
    id: "qatari-legal-ai",
    title: "Qatari Legal AI",
    category: "Legal research",
    summary: "Ask questions about Qatari law in Arabic and follow citations back to the relevant articles. Keep case facts and open questions available across follow-ups.",
    imageAlt: "Qatari Legal AI research interface in Arabic",
  },
  {
    id: "chat-with-database",
    title: "QueryLens",
    category: "Data analytics",
    summary: "Ask questions about spreadsheets and databases, then inspect the SQL behind each answer.",
    image: "/projects/querylens/chart-current.png",
    imageAlt: "QueryLens showing a grouped revenue chart generated from three data tables",
  },
  {
    id: "mustashar-data-platform",
    title: "Mustashar",
    category: "Data pipelines",
    summary: "Turn education regulations and salary data into cited answers in Arabic.",
    imageAlt: "Mustashar dashboard showing source pipelines and dataset metrics",
  },
]

const slides = featured.flatMap((work) => {
  const project = getProjectById(work.id)
  return project ? [{ ...work, image: work.image ?? project.coverImage }] : []
})

export default function Projects() {
  if (!slides.length) return null

  return (
    <section id="projects" aria-labelledby="selected-work-title" className="section-anchor selected-work">
      <header className="section-heading centered-heading">
        <span className="eyebrow">Featured projects</span>
        <h2 id="selected-work-title">Selected work in<br /> applied AI</h2>
      </header>
      <ProjectCarousel projects={slides} />
    </section>
  )
}
