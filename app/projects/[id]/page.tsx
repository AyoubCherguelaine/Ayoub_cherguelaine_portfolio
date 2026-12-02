import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Code2, ExternalLink, Github, Play, UsersRound } from "lucide-react"
import { notFound } from "next/navigation"

import Contact from "@/components/contact"
import { RollingLabel } from "@/components/motion/rolling-label"
import {
  getProjectById,
  profileSnapshot,
  projects,
  type ProjectLinkStatus,
  type PublicEvidence,
} from "@/lib/portfolio-data"
import { absoluteUrl } from "@/lib/site-config"

type PageProps = {
  params: Promise<{ id: string }>
}

const statusLabel: Record<ProjectLinkStatus, string> = {
  private: "Private Assets",
  request: "Demo on Request",
  coming_soon: "Coming Soon",
  available: "Open Source",
  demo_only: "Closed Source · Demo Only",
}

const evidencePlatformLabel: Record<PublicEvidence["platform"], string> = {
  github: "GitHub",
  huggingface_model: "HF Model",
  huggingface_dataset: "HF Dataset",
}

export async function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params
  const project = getProjectById(id)

  if (!project) {
    return {
      title: "Project Not Found | Ayoub Cherguelaine",
    }
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: absoluteUrl(`/projects/${project.id}`),
    },
    openGraph: {
      type: "article",
      url: absoluteUrl(`/projects/${project.id}`),
      title: project.title,
      description: project.summary,
      images: [
        {
          url: absoluteUrl(`/projects/${project.id}/opengraph-image`),
          width: 1200,
          height: 630,
          alt: `${project.title} case-study preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: [absoluteUrl(`/projects/${project.id}/twitter-image`)],
    },
  }
}

function getVideoEmbedUrl(videoUrl?: string): string | null {
  if (!videoUrl) return null

  try {
    const url = new URL(videoUrl)
    const host = url.hostname.replace(/^www\./, "")
    const videoId = host === "youtu.be"
      ? url.pathname.split("/")[1]
      : host === "youtube.com" || host === "youtube-nocookie.com"
        ? url.pathname === "/watch"
          ? url.searchParams.get("v")
          : /^\/(embed|shorts)\//.test(url.pathname)
            ? url.pathname.split("/")[2]
            : null
        : null

    return videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId)
      ? `https://www.youtube-nocookie.com/embed/${videoId}`
      : null
  } catch {
    return null
  }
}

function CaseStudyNotes({
  id,
  title,
  notes,
}: {
  id: string
  title: string
  notes: { title: string; content: string }[]
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="case-study-section">
      <h2 id={`${id}-heading`} className="case-study-heading project-display">{title}</h2>
      <div className="case-study-notes">
        {notes.map((note) => (
          <div key={note.title} className="case-study-note">
            <h3>{note.title}</h3>
            <p>{note.content}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function formatMetrics(metrics?: PublicEvidence["metrics"]) {
  const items: string[] = []

  if (metrics?.downloads !== undefined) {
    items.push(`${metrics.downloads.toLocaleString()} downloads`)
  }
  if (metrics?.likes !== undefined) {
    items.push(`${metrics.likes.toLocaleString()} likes`)
  }
  if (metrics?.stars !== undefined) {
    items.push(`${metrics.stars.toLocaleString()} stars`)
  }

  return items
}

export default async function ProjectDetailsPage({ params }: PageProps) {
  const { id } = await params
  const project = getProjectById(id)

  if (!project) {
    notFound()
  }

  const { video, demo, github, status } = project.links
  const videoEmbedUrl = getVideoEmbedUrl(video)
  const sections = [
    { id: "project-overview", label: "Overview" },
    { id: "project-context", label: "Case study" },
    ...(videoEmbedUrl ? [{ id: "demo-video", label: "Demo" }] : []),
    ...(project.screenshots?.length ? [{ id: "screenshots", label: "Screenshots" }] : []),
    { id: "implementation-details", label: "Implementation" },
    { id: "public-evidence", label: "Public evidence" },
  ]
  const overview = [
    { title: "Timeline", content: project.details.timeline, icon: CalendarDays },
    { title: "Role & scope", content: project.details.roleScope, icon: Code2 },
    { title: "Team setup", content: project.details.teamSetup, icon: UsersRound },
  ]
  const contextNotes = [
    { title: "Problem", content: project.problem },
    { title: "Solution", content: project.solution },
    { title: "Impact", content: project.impact },
  ]
  const implementationNotes = [
    { title: "Architecture", content: project.details.architecture },
    { title: "Data & Evaluation", content: project.details.dataEvaluation },
    { title: "Production & Ops", content: project.details.productionOps },
    { title: "Lessons Learned", content: project.details.lessonsLearned },
  ]

  const projectIndex = projects.findIndex((item) => item.id === project.id)
  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null

  const publicEvidence = (project.publicEvidence ?? []).filter(
    (evidence) => evidence.visibility === "public",
  )
  const latestVerification = publicEvidence.reduce(
    (latest, evidence) =>
      evidence.verifiedOn > latest ? evidence.verifiedOn : latest,
    profileSnapshot.verifiedOn as string,
  )
  const verifiedLabel = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${latestVerification}T00:00:00Z`))

  const cover = project.heroImage?.src ?? project.coverImage

  return (
    <main className="portfolio-inner project-showcase case-study min-h-screen">
      <article className="case-study-body">
        <div className="case-study-topline">
          <Link href="/projects" className="project-text-link">
            <ArrowLeft size={16} aria-hidden="true" /> Back to projects
          </Link>
          {status && <span className="case-study-status">{statusLabel[status]}</span>}
        </div>

        <header className="inner-heading case-study-intro hero-rise">
          <span className="eyebrow">Case study</span>
          <h1 className="project-display">{project.title}</h1>
          <p>{project.summary}</p>
          {(video || demo || github) && (
            <div className="case-study-actions" aria-label="Project links" role="group">
              {video && (
                <a
                  href={videoEmbedUrl ? "#demo-video" : video}
                  target={videoEmbedUrl ? undefined : "_blank"}
                  rel={videoEmbedUrl ? undefined : "noopener noreferrer"}
                  className="primary-action"
                >
                  <Play size={16} aria-hidden="true" />
                  <RollingLabel>Watch demo</RollingLabel>
                </a>
              )}
              {demo && (
                <a href={demo} target="_blank" rel="noopener noreferrer" className={video ? "secondary-action" : "primary-action"}>
                  <RollingLabel>{demo.startsWith("https://huggingface.co/") ? "View on Hugging Face" : "Live demo"}</RollingLabel>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {github && (
                <a href={github} target="_blank" rel="noopener noreferrer" className={demo || video ? "secondary-action" : "primary-action"}>
                  <Github size={16} aria-hidden="true" />
                  <RollingLabel>Repository</RollingLabel>
                </a>
              )}
            </div>
          )}
        </header>

        <a
          href={cover}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open full-size image: ${project.title}`}
          className="case-study-cover case-media-link hero-rise"
        >
          <div className={`case-study-cover-media ${project.heroImage?.focusClassName ? "aspect-[1280/790]" : ""}`}>
            <Image
              src={cover}
              alt={project.heroImage?.alt ?? `${project.title} cover`}
              width={project.heroImage?.width ?? (project.screenshots?.length ? 1600 : 1200)}
              height={project.heroImage?.height ?? (project.screenshots?.length ? 1200 : 720)}
              sizes="(min-width: 1160px) 1080px, calc(100vw - 60px)"
              priority
              className={project.heroImage?.focusClassName ?? "h-auto w-full"}
            />
          </div>
          <span className="catalog-card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
        </a>

        <div className="case-study-index">
          <ul className="catalog-card-tags" aria-label="Project tags" role="list">
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <nav aria-label="In this case study">
            {sections.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
        </div>

        <section id="project-overview" aria-labelledby="project-overview-heading" className="case-study-section">
          <h2 id="project-overview-heading" className="case-study-heading project-display">Project overview</h2>
          <dl className="case-study-overview">
            {overview.map(({ title, content, icon: Icon }) => (
              <div key={title} className="case-study-panel">
                <dt>
                  <span className="portfolio-mark"><Icon size={19} aria-hidden="true" /></span>
                  {title}
                </dt>
                <dd>{content}</dd>
              </div>
            ))}
          </dl>
        </section>

        <CaseStudyNotes id="project-context" title="Problem, solution & impact" notes={contextNotes} />

        {videoEmbedUrl && (
          <section id="demo-video" aria-labelledby="demo-video-heading" className="case-study-section">
            <div className="case-study-section-header">
              <h2 id="demo-video-heading" className="case-study-heading project-display">Project demo</h2>
              <a href={video} target="_blank" rel="noopener noreferrer" className="project-text-link">
                Watch on YouTube <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="case-study-video">
              <iframe
                src={videoEmbedUrl}
                title={`${project.title} — demo video`}
                width="1280"
                height="720"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </section>
        )}

        {project.screenshots?.length ? (
          <section id="screenshots" aria-labelledby="screenshots-heading" className="case-study-section">
            <h2 id="screenshots-heading" className="case-study-heading project-display">Inside the platform</h2>
            <div className="case-study-gallery">
              {project.screenshots.map((screenshot) => (
                <figure key={screenshot.src} className="case-study-panel">
                  <a
                    href={screenshot.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="case-study-screenshot case-media-link"
                    aria-label={`Open full-size image: ${screenshot.alt}`}
                  >
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      fill
                      sizes="(min-width: 1160px) 525px, (min-width: 641px) 46vw, calc(100vw - 64px)"
                    />
                    <span className="catalog-card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
                  </a>
                  <figcaption>{screenshot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        <CaseStudyNotes id="implementation-details" title="Implementation details" notes={implementationNotes} />

        <section id="public-evidence" aria-labelledby="public-evidence-heading" className="case-study-section">
          <div className="case-study-section-header">
            <h2 id="public-evidence-heading" className="case-study-heading project-display">Public evidence</h2>
            {publicEvidence.length > 0 && <p className="case-study-verification">Last verified {verifiedLabel}</p>}
          </div>

          {publicEvidence.length > 0 ? (
            <ul className="case-study-evidence" role="list">
              {publicEvidence.map((evidence) => {
                const metrics = formatMetrics(evidence.metrics)

                return (
                  <li key={evidence.url}>
                    <a href={evidence.url} target="_blank" rel="noopener noreferrer" className="case-study-panel case-study-evidence-card">
                      <p className="catalog-card-category">{evidencePlatformLabel[evidence.platform]}</p>
                      <h3>{evidence.label}</h3>
                      <span className="catalog-card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
                      {metrics.length > 0 && (
                        <ul className="catalog-card-tags" aria-label="Public metrics" role="list">
                          {metrics.map((metric) => <li key={metric}>{metric}</li>)}
                        </ul>
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="case-study-panel case-study-evidence-empty">
              {status === "demo_only" && video ? (
                <>
                  <p>The demo video is the only public project artifact. The source code is private.</p>
                  <a href={video} target="_blank" rel="noopener noreferrer" className="project-text-link">
                    Watch demo <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </>
              ) : (
                <p>{status === "private" ? "Project repositories and assets are private." : "This case study has no additional public artifacts."}</p>
              )}
            </div>
          )}
        </section>

        <nav className="case-study-pagination" aria-label="More projects">
          {previousProject && (
            <Link href={`/projects/${previousProject.id}`} className="case-study-panel">
              <span className="catalog-card-arrow" aria-hidden="true"><ArrowLeft size={18} /></span>
              <span><span className="catalog-card-category">Previous project</span><strong>{previousProject.title}</strong></span>
            </Link>
          )}
          {nextProject && (
            <Link href={`/projects/${nextProject.id}`} className="case-study-panel case-study-next">
              <span><span className="catalog-card-category">Next project</span><strong>{nextProject.title}</strong></span>
              <span className="catalog-card-arrow" aria-hidden="true"><ArrowRight size={18} /></span>
            </Link>
          )}
        </nav>
      </article>

      <Contact />
    </main>
  )
}
