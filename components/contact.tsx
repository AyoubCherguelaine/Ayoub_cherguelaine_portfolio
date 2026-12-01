import Image from "next/image"
import { Calendar, Mail, Linkedin, Github, MessageCircle } from "lucide-react"
import { RollingLabel } from "@/components/motion/rolling-label"
import { siteConfig } from "@/lib/site-config"

export default function Contact() {
  return (
    <section id="contact" className="contact-section section-anchor" aria-labelledby="contact-title">
      <div>
        <div className="contact-frame">
          <div className="contact-banner">
            <header>
              <span className="eyebrow">Available for projects &amp; retainers</span>
              <h2 id="contact-title">Ready to start<br /> your next project?</h2>
              <a href={`mailto:${siteConfig.email}`} className="secondary-action"><RollingLabel>Get in touch</RollingLabel></a>
            </header>
            <div className="contact-booking">
              <span className="eyebrow">Free consultation</span>
              <Calendar size={30} aria-hidden="true" />
              <h3>Quick 15-minute call</h3>
              <p>Pick a time that works for you.</p>
              <a href={siteConfig.links.cal} target="_blank" rel="noopener noreferrer" className="primary-action">
                <RollingLabel>Book a free call</RollingLabel>
              </a>
            </div>
          </div>
        </div>

        <div className="contact-links my-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href="mailto:cherguelainea@gmail.com"
            className="hover-lift flex flex-col items-center gap-3 rounded-lg border border-border bg-card p-6 text-center transition-colors hover:border-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <Mail size={32} className="text-primary" />
            <h3 className="font-semibold text-foreground">Email</h3>
            <p className="text-sm text-muted-foreground">
              cherguelainea@gmail.com
            </p>
          </a>

          <a
            href="https://www.linkedin.com/in/ayoub-cherguelaine"
            target="_blank"
            rel="noopener noreferrer"
            className="hover-lift flex flex-col items-center gap-3 rounded-lg border border-border bg-card p-6 text-center transition-colors hover:border-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <Linkedin size={32} className="text-primary" />
            <h3 className="font-semibold text-foreground">LinkedIn</h3>
            <p className="text-sm text-muted-foreground">Connect with me</p>
          </a>

          <a
            href="https://github.com/AyoubCherguelaine"
            target="_blank"
            rel="noopener noreferrer"
            className="hover-lift flex flex-col items-center gap-3 rounded-lg border border-border bg-card p-6 text-center transition-colors hover:border-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <Github size={32} className="text-primary" />
            <h3 className="font-semibold text-foreground">GitHub</h3>
            <p className="text-sm text-muted-foreground">View my code</p>
          </a>

          <a
            href="https://huggingface.co/AyoubChLin"
            target="_blank"
            rel="noopener noreferrer"
            className="hover-lift flex flex-col items-center gap-3 rounded-lg border border-border bg-card p-6 text-center transition-colors hover:border-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <Image
              src="/huggingface-logo.svg"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8"
            />
            <h3 className="font-semibold text-foreground">Hugging Face</h3>
            <p className="text-sm text-muted-foreground">Models and datasets</p>
          </a>

          <a
            href="https://wa.me/213554372377"
            target="_blank"
            rel="noopener noreferrer"
            className="hover-lift flex flex-col items-center gap-3 rounded-lg border border-border bg-card p-6 text-center transition-colors hover:border-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <MessageCircle size={32} className="text-primary" />
            <h3 className="font-semibold text-foreground">WhatsApp</h3>
            <p className="text-sm text-muted-foreground">+213554372377</p>
          </a>
        </div>
      </div>
    </section>
  )
}
