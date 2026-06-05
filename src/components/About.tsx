import { useEffect, useRef, useState } from "react"
import { useInView } from "motion/react"
import { Reveal } from "./Reveal"
import { SectionHeader } from "./Section"
import { about, stats } from "../data/content"

function Stat({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="border-t border-line pt-5">
        <div className="text-5xl font-semibold tracking-tight text-snow sm:text-6xl">{value}</div>
        <div className="mt-2 text-sm text-fog">{label}</div>
      </div>
    </Reveal>
  )
}

export function About() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })
  const [, setSeen] = useState(false)
  useEffect(() => {
    if (inView) setSeen(true)
  }, [inView])

  return (
    <section ref={ref} id="about" className="relative mx-auto max-w-6xl px-6 py-28 sm:px-8 sm:py-36">
      <SectionHeader index="01" title="Building for the web, end to end." kicker="About" />

      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          {about.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="text-balance text-lg leading-relaxed text-mist sm:text-xl">{p}</p>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 self-start">
          {stats.map((s, i) => (
            <Stat key={s.label} value={s.value} label={s.label} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
