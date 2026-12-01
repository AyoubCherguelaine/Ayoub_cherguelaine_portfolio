"use client"

import { useState, type CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { motion } from "motion/react"
import { RollingLabel } from "@/components/motion/rolling-label"

export type FeaturedProject = {
  id: string
  title: string
  category: string
  summary: string
  image: string
  imageAlt: string
}

export default function ProjectCarousel({ projects }: { projects: FeaturedProject[] }) {
  const [active, setActive] = useState(0)
  const select = (index: number) => setActive((index + projects.length) % projects.length)

  return (
    <div
      className="featured-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault()
          select(active + (event.key === "ArrowLeft" ? -1 : 1))
        }
      }}
    >
      <motion.div
        className="featured-stage"
        onPanEnd={(_, { offset }) => {
          if (Math.abs(offset.x) > 45) select(active + (offset.x < 0 ? 1 : -1))
        }}
      >
        {projects.map((project, index) => {
          const distance = (index - active + projects.length) % projects.length
          const position = distance === projects.length - 1 ? -1 : distance
          return (
            <article
              key={project.id}
              className="featured-slide"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${projects.length}`}
              data-position={position}
              inert={position !== 0}
              style={{ "--slide-position": position } as CSSProperties}
            >
              <div className="featured-slide-copy">
                <h3>{project.title}</h3>
                <p className="featured-category">{project.category}</p>
                <p className="featured-description">{project.summary}</p>
                <Link href={`/projects/${project.id}`} className="primary-action">
                  <RollingLabel>View case study</RollingLabel>
                </Link>
              </div>
              <div className="featured-slide-image">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 1140px) 510px, (min-width: 641px) 48vw, calc(100vw - 66px)"
                  draggable={false}
                />
              </div>
            </article>
          )
        })}
      </motion.div>
      <div className="featured-controls">
        <button type="button" aria-label="Previous project" onClick={() => select(active - 1)}><ChevronLeft size={18} /></button>
        <div className="featured-dots">
          {projects.map(({ id, title }, index) => (
            <button
              key={id}
              type="button"
              aria-label={`Show ${title}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => select(index)}
            />
          ))}
        </div>
        <button type="button" aria-label="Next project" onClick={() => select(active + 1)}><ChevronRight size={18} /></button>
      </div>
      <p className="sr-only" aria-live="polite">{projects[active].title}, {active + 1} of {projects.length}</p>
    </div>
  )
}
