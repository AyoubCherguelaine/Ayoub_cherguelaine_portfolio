import type { CSSProperties } from "react"
import Image from "next/image"
import { Bot, Braces, Database, Download, FileScan, Github, Linkedin } from "lucide-react"
import { RollingLabel } from "@/components/motion/rolling-label"
import { siteConfig } from "@/lib/site-config"

const icons = [FileScan, Bot, Database, Braces, Bot, FileScan, Braces, Database, FileScan, Database, Bot, Braces]
const rise = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties

export default function Hero() {
  return (
    <section id="home" className="portfolio-hero" aria-labelledby="hero-title">
      <div className="hero-scenery" aria-hidden="true">
        {["left", "right"].map((side) => (
          <div className={`hero-orbits hero-orbits-${side}`} key={side}>
            <span className="hero-ring" />
            <span className="hero-ring" />
            <span className="hero-ring" />
            <div className="hero-orbit-track">
              {icons.map((Icon, index) => (
                <div key={index} className="hero-tile-position" style={{ "--tile-angle": `${index * 30}deg` } as CSSProperties}>
                  <div className="hero-tile"><Icon size={30} strokeWidth={2.6} /></div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="hero-copy">
        <span className="eyebrow hero-rise">Applied AI Engineer</span>
        <h1 id="hero-title" className="hero-rise" style={rise(100)}>
          I build AI agents<br className="hero-break" /> and <em>applied AI systems</em>
        </h1>
        <p className="hero-rise" style={rise(180)}>
          I’m Ayoub Cherguelaine. My work spans workflow automation, document intelligence, and tools for working with data.
        </p>
        <div className="hero-actions hero-rise" style={rise(260)}>
          <a href={siteConfig.links.cal} target="_blank" rel="noopener noreferrer" className="primary-action">
            <RollingLabel>Book a free call</RollingLabel>
          </a>
          <a href="#projects" className="secondary-action"><RollingLabel>View projects</RollingLabel></a>
          <span className="hero-note" aria-hidden="true">Schedule a 15-min call</span>
        </div>
        <div className="hero-proof hero-rise" style={rise(350)}>
          <p>Find me online</p>
          <div className="hero-socials">
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden="true" /> GitHub</a>
            <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
            <a href={siteConfig.links.huggingface} target="_blank" rel="noopener noreferrer"><Image src="/huggingface-logo.svg" alt="" width={17} height={17} /> Hugging Face</a>
            <a href="/CHERGUELAINE_Ayoub.pdf" download><Download size={16} aria-hidden="true" /> CV</a>
          </div>
        </div>
      </div>
    </section>
  )
}
