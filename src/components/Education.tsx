import { Reveal } from "./Reveal"
import { SectionHeader } from "./Section"
import { education } from "../data/content"

export function Education() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-28 sm:px-8 sm:py-36">
      <SectionHeader index="05" title="Education." kicker="Foundation" />
      <div className="grid gap-4 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.school} delay={i * 0.1}>
            <div className="h-full rounded-2xl border border-line bg-surface/40 p-7">
              <div className="font-mono text-xs text-fog">{e.period}</div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-snow">{e.school}</h3>
              <p className="mt-2 text-mist">{e.credential}</p>
              <p className="mt-1 text-sm text-fog">{e.location}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
