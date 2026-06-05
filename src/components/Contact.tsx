import { Github, Linkedin, Mail, Phone } from "lucide-react"
import { Reveal } from "./Reveal"
import { profile } from "../data/content"

export function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-line">
      {/* glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-[-30%] left-1/2 h-[60vh] w-[80vh] -translate-x-1/2 rounded-full bg-accent/12 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-32 text-center sm:px-8 sm:py-44">
        <Reveal>
          <p className="mb-6 font-mono text-xs tracking-widest text-fog uppercase">
            <span className="text-accent">06</span> · Contact
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mx-auto max-w-4xl text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.03em] sm:text-7xl">
            Let&apos;s build something
            <br />
            <span className="text-fog">worth shipping.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-12 inline-flex items-center gap-3 rounded-full bg-snow px-7 py-3.5 text-lg font-medium text-ink transition-transform hover:scale-[1.03] active:scale-95"
          >
            <Mail className="size-5" />
            {profile.email}
          </a>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-mist transition-all hover:border-snow hover:text-snow"
            >
              <Github className="size-4" /> GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-mist transition-all hover:border-snow hover:text-snow"
            >
              <Linkedin className="size-4" /> LinkedIn
            </a>
            <a
              href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-mist transition-all hover:border-snow hover:text-snow"
            >
              <Phone className="size-4" /> {profile.phone}
            </a>
          </div>
        </Reveal>
      </div>

      <div className="relative border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-7 text-sm text-fog sm:flex-row sm:px-8">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span className="font-mono text-xs">Built with React · TypeScript · Tailwind</span>
        </div>
      </div>
    </footer>
  )
}
