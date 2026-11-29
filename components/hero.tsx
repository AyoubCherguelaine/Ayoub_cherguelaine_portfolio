import type { CSSProperties } from "react"
import Image from "next/image"
import { ArrowDownRight, Calendar, Github, Linkedin, Download } from "lucide-react"
import { profileSnapshot } from "@/lib/portfolio-data"

function LanguageNetwork() {
  const nodes = Array.from({ length: 72 }, (_, index) => {
    const angle = index * 2.399963
    const radius = Math.sqrt(index / 72) * 185
    return {
      x: 250 + Math.cos(angle) * radius,
      y: 250 + Math.sin(angle) * radius * 0.85,
    }
  })

  return (
    <div className="language-network hero-rise" style={rise(200)} aria-hidden="true">
      <svg viewBox="0 0 500 500" className="network-sculpture">
        <defs>
          <radialGradient id="network-glow">
            <stop stopColor="#c1f760" stopOpacity=".12" />
            <stop offset="1" stopColor="#c1f760" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="250" cy="250" r="235" fill="url(#network-glow)" />
        <g fill="none" stroke="currentColor" strokeWidth=".65">
          <ellipse cx="250" cy="250" rx="195" ry="165" opacity=".25" />
          <ellipse
            cx="250"
            cy="250"
            rx="195"
            ry="65"
            transform="rotate(-35 250 250)"
            opacity=".35"
          />
          <ellipse
            cx="250"
            cy="250"
            rx="95"
            ry="178"
            transform="rotate(30 250 250)"
            opacity=".2"
          />
          {nodes.flatMap((node, index) =>
            nodes.slice(index + 1).map((other, offset) => {
              const distance = Math.hypot(node.x - other.x, node.y - other.y)
              return distance < 83 ? (
                <line
                  key={`${index}-${offset}`}
                  x1={node.x}
                  y1={node.y}
                  x2={other.x}
                  y2={other.y}
                  opacity={(1 - distance / 100) * 0.55}
                />
              ) : null
            }),
          )}
        </g>
        {nodes.map((node, index) => (
          <circle
            key={index}
            cx={node.x}
            cy={node.y}
            r={index % 7 === 0 ? 3 : 1.6}
            fill="currentColor"
            opacity={index % 7 === 0 ? 1 : 0.6}
          />
        ))}
      </svg>
      <span className="network-label network-label-top">
        Document AI
        <br />
        <span>OCR · RAG · Agents</span>
      </span>
      <span className="network-label network-label-bottom">
        Production Delivery
        <br />
        <span>Legal · Insurance · Trade</span>
      </span>
    </div>
  )
}

const rise = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties

export default function Hero({ github }: { github: typeof profileSnapshot.github }) {
  return (
    <section id="home" className="portfolio-hero">
      <div aria-hidden="true" className="hero-ambient">
        <div className="hero-glow absolute -top-1/3 -left-[10%] h-[34rem] w-[34rem] rounded-full bg-primary opacity-[0.10] blur-[120px]" />
        <div
          className="hero-glow absolute top-1/4 -right-[12%] h-[30rem] w-[30rem] rounded-full bg-[#8fa277] opacity-[0.12] blur-[130px]"
          style={{ animationDelay: "-7s" }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(193,247,96,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(193,247,96,0.7) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(ellipse at 60% 40%, #000 25%, transparent 72%)",
          }}
        />
      </div>
      <div className="hero-topline hero-rise" style={rise(0)}>
        <span className="eyebrow availability">
          <span />
          Available for projects &amp; retainers
        </span>
        <span className="eyebrow text-muted-foreground">
          Applied AI Engineer
        </span>
      </div>
      <div className="hero-layout">
        <div className="hero-copy">
          <h1 className="hero-rise" style={rise(90)}>
            Ayoub
            <br />
            <span className="text-primary">Cherguelaine</span>
          </h1>
          <h2 className="hero-rise" style={rise(160)}>Applied AI Engineer</h2>
          <p className="hero-rise" style={rise(220)}>
            I build Arabic/English document AI and agent systems for legal, insurance &amp; trade-finance teams — from scanned PDF to source-verified answer.
          </p>
          <div className="hero-focus-tags hero-rise" style={rise(280)}>
            <code>Document AI</code>
            <span className="divider">·</span>
            <code>AI Agents</code>
            <span className="divider">·</span>
            <code>Data Engineering</code>
          </div>
          <div className="hero-cta-block hero-rise" style={rise(340)}>
            <div className="hero-actions">
              <a
                href="https://cal.com/ayoub-cherguelaine-nsa8kv/15min"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-action"
              >
                Book a 15-min call
                <Calendar size={18} />
              </a>
              <a href="#projects" className="secondary-action">
                View Projects
                <ArrowDownRight size={15} />
              </a>
              <a
                href="/CHERGUELAINE_Ayoub.pdf"
                download="CHERGUELAINE_Ayoub.pdf"
                className="text-action"
              >
                Download CV
                <Download size={15} />
              </a>
            </div>
          </div>
          <div className="hero-socials hero-rise" style={rise(400)}>
            <a
              href="https://github.com/AyoubCherguelaine"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Ayoub Cherguelaine GitHub profile"
            >
              <Github size={18} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ayoub-cherguelaine"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Ayoub Cherguelaine LinkedIn profile"
            >
              <Linkedin size={18} />
              LinkedIn
            </a>
            <a
              href="https://huggingface.co/AyoubChLin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Ayoub Cherguelaine Hugging Face profile"
            >
              <Image
                src="/huggingface-logo.svg"
                alt=""
                width={18}
                height={18}
              />
              Hugging Face
            </a>
          </div>
        </div>
        <LanguageNetwork />
      </div>
      <div className="hero-proof hero-rise" style={rise(460)}>
        <div>
          <strong>
            {github.publicRepos}
            <span> /</span>
          </strong>
          <p>GitHub public repos</p>
        </div>
        <div>
          <strong>
            {profileSnapshot.huggingFace.publicModels}
            <span> /</span>
          </strong>
          <p>Hugging Face models</p>
        </div>
        <div>
          <strong>
            {profileSnapshot.huggingFace.publicDatasets}
            <span> /</span>
          </strong>
          <p>Hugging Face datasets</p>
        </div>
        <p className="hero-proof-note">
          GitHub counters refresh hourly.
          <br />
          HF snapshot: {profileSnapshot.verifiedLabel}
          <br />
          <span>Typical response window: within 24h.</span>
        </p>
      </div>
    </section>
  )
}
