const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://portfolio4ayoub.netlify.app"

export const siteConfig = {
  name: "Ayoub Cherguelaine",
  role: "Applied AI Engineer",
  title: "Ayoub Cherguelaine - Applied AI Engineer | AI Agents & Automation",
  description:
    "I build AI agents and applied AI systems for workflow automation, data tools, and document intelligence. Available for projects and retainers.",
  url: baseUrl,
  email: "cherguelainea@gmail.com",
  location: "Riyadh, Saudi Arabia",
  links: {
    github: "https://github.com/AyoubCherguelaine",
    linkedin: "https://www.linkedin.com/in/ayoub-cherguelaine",
    huggingface: "https://huggingface.co/AyoubChLin",
    cal: "https://cal.com/ayoub-cherguelaine-nsa8kv/15min",
  },
} as const

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`
  return `${siteConfig.url}${normalized}`
}
