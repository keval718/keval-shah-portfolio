import { useRef, type MouseEvent } from "react"
import { motion, useMotionTemplate, useMotionValue } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "./Reveal"
import { SectionHeader } from "./Section"
import { projects, type Project } from "../data/content"

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const ref = useRef<HTMLDivElement>(null)

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${project.accent}18, transparent 70%)`

  return (
    <Reveal delay={index * 0.08} y={36}>
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 250, damping: 22 }}
        className="group relative h-full overflow-hidden rounded-3xl border border-line bg-surface/40 p-8"
      >
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background }}
        />

        <div className="relative z-10 flex h-full flex-col">
          <div className="mb-6 flex items-start justify-between">
            <span
              className="font-mono text-sm"
              style={{ color: project.accent }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <ArrowUpRight className="size-5 text-fog transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-snow" />
          </div>

          <h3 className="text-2xl font-semibold tracking-tight text-snow">{project.name}</h3>
          <p className="mt-2 text-mist">{project.blurb}</p>

          <ul className="mt-6 space-y-2.5">
            {project.points.map((pt, j) => (
              <li key={j} className="flex gap-3 text-sm leading-relaxed text-fog">
                <span
                  className="mt-1.5 size-1 shrink-0 rounded-full"
                  style={{ backgroundColor: project.accent }}
                />
                {pt}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            {project.stack.map((t) => (
              <span
                key={t}
                className="rounded-md border border-line bg-ink/50 px-2.5 py-1 font-mono text-xs text-mist"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </Reveal>
  )
}

export function Projects() {
  return (
    <section id="projects" className="relative border-t border-line bg-ink-soft/40">
      <div className="mx-auto max-w-6xl px-6 py-28 sm:px-8 sm:py-36">
        <SectionHeader index="04" title="Selected projects." kicker="Work" />
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
