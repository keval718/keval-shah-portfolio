import { useRef } from "react"
import { motion, useScroll, useSpring } from "motion/react"
import { Reveal } from "./Reveal"
import { SectionHeader } from "./Section"
import { experience } from "../data/content"

export function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 60%", "end 80%"],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <section id="work" className="relative mx-auto max-w-6xl px-6 py-28 sm:px-8 sm:py-36">
      <SectionHeader index="03" title="Where I've shipped." kicker="Experience" />

      <div ref={ref} className="relative">
        {/* Timeline rail */}
        <div className="absolute bottom-0 left-0 top-2 w-px bg-line md:left-[6.5rem]" />
        <motion.div
          style={{ scaleY }}
          className="absolute bottom-0 left-0 top-2 w-px origin-top bg-gradient-to-b from-accent to-[#7c8cff] md:left-[6.5rem]"
        />

        <div className="space-y-16">
          {experience.map((job) => (
            <Reveal key={job.company} delay={0.05} y={32}>
              <div className="relative grid gap-x-10 gap-y-4 pl-8 md:grid-cols-[6.5rem_1fr] md:pl-0">
                {/* Node */}
                <span className="absolute left-[-4px] top-2 size-2.5 rounded-full bg-accent ring-4 ring-ink md:left-[6.5rem] md:-translate-x-[5px]" />

                <div className="font-mono text-xs leading-relaxed text-fog md:pt-1.5 md:text-right">
                  {job.period}
                </div>

                <div className="md:pl-10">
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="text-2xl font-semibold tracking-tight text-snow">{job.company}</h3>
                    <span className="text-fog">·</span>
                    <span className="text-mist">{job.role}</span>
                  </div>
                  <p className="mt-1 text-sm text-fog">{job.location}</p>

                  <ul className="mt-5 space-y-3">
                    {job.points.map((pt, j) => (
                      <li key={j} className="flex gap-3 text-mist">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-accent/70" />
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-line bg-surface/40 px-2.5 py-1 font-mono text-xs text-fog"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
