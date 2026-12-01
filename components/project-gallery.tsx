import Image from "next/image"
import Link from "next/link"
import { ChevronsRight } from "lucide-react"
import { RollingLabel } from "@/components/motion/rolling-label"
import { projects } from "@/lib/portfolio-data"

const galleryIds = [
  "doctool-document-ai",
  "qatari-legal-ai",
  "chat-with-database",
  "mustashar-data-platform",
]

const gallery = projects
  .filter((project) => galleryIds.includes(project.id))
  .concat(projects.filter((project) => !galleryIds.includes(project.id)).slice(0, 8))

function GalleryImage({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="gallery-image">
      <Image src={project.coverImage} alt="" fill sizes="(max-width: 640px) 30vw, 360px" />
    </div>
  )
}

export default function ProjectGallery() {
  const rows = [gallery.slice(0, 6), gallery.slice(6)]

  return (
    <section className="project-gallery" aria-labelledby="gallery-title">
      <div className="gallery-tracks" aria-hidden="true">
        {rows.map((row, index) => (
          <div key={index} className="gallery-track">
            {row.map((project) => <GalleryImage key={project.id} project={project} />)}
            {row.map((project) => <GalleryImage key={`repeat-${project.id}`} project={project} />)}
          </div>
        ))}
      </div>
      <div className="gallery-mobile" aria-hidden="true">
        {gallery.slice(0, 9).map((project) => <GalleryImage key={project.id} project={project} />)}
      </div>
      <div className="gallery-medallion">
        <span className="portfolio-mark" aria-hidden="true"><ChevronsRight size={23} strokeWidth={3.4} /></span>
        <h2 id="gallery-title">{projects.length} Applied AI<br /> &amp; Data Projects</h2>
        <Link href="/projects" className="primary-action"><RollingLabel>Explore all projects</RollingLabel></Link>
      </div>
    </section>
  )
}
