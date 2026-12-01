import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import type { Project } from "@/lib/portfolio-data"

export type ProjectPreview = Pick<Project, "id" | "title" | "summary" | "coverImage" | "tags"> & {
  category?: string
  format?: string
}

export default function ProjectCard({ project }: { project: ProjectPreview }) {
  const titleId = `project-${project.id}-title`
  const [displayTitle] = project.title.split(" — ")
  const category = project.category?.toLowerCase()
  const tags = project.tags.filter((tag) => tag.toLowerCase() !== category).slice(0, 3)

  return (
    <article>
      <Link
        href={`/projects/${project.id}`}
        aria-labelledby={titleId}
        className="catalog-card"
      >
        <div className="catalog-card-image" data-illustration={project.coverImage.endsWith(".svg") || undefined}>
          <Image
            src={project.coverImage}
            alt=""
            fill
            sizes="(min-width: 1720px) 526px, (min-width: 1080px) 31vw, (min-width: 640px) 46vw, calc(100vw - 40px)"
          />
          {project.format && <span className="catalog-card-format">{project.format}</span>}
        </div>
        <div className="catalog-card-heading">
          <div>
            {project.category && <p className="catalog-card-category">{project.category}</p>}
            <h3 id={titleId} className="project-display">{displayTitle}</h3>
          </div>
          <span className="catalog-card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
        </div>
        <p className="catalog-card-summary">{project.summary}</p>
        {tags.length > 0 && (
          <ul className="catalog-card-tags" aria-label="Project tags" role="list">
            {tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        )}
      </Link>
    </article>
  )
}
