import { Reveal } from "./Reveal"

type Props = {
  index: string
  title: string
  kicker?: string
}

export function SectionHeader({ index, title, kicker }: Props) {
  return (
    <div className="mb-14">
      <Reveal>
        <div className="mb-5 flex items-center gap-3 font-mono text-xs tracking-widest text-fog uppercase">
          <span className="text-accent">{index}</span>
          <span className="h-px w-10 bg-line" />
          {kicker}
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
      </Reveal>
    </div>
  )
}
