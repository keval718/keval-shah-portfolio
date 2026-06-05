import { Reveal } from "./Reveal"
import { SectionHeader } from "./Section"
import { skillGroups } from "../data/content"

export function Skills() {
  return (
    <section id="skills" className="relative border-y border-line bg-ink-soft/40">
      <div className="mx-auto max-w-6xl px-6 py-28 sm:px-8 sm:py-36">
        <SectionHeader index="02" title="A toolkit honed over seven years." kicker="Capabilities" />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-2xl border border-line bg-surface/40 p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-surface/70">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-lg font-medium text-snow">{group.title}</h3>
                  <span className="font-mono text-xs text-fog">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line bg-ink/60 px-3 py-1 text-sm text-mist transition-colors group-hover:border-line/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
