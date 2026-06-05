import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { ArrowDown, Github, Linkedin, MapPin } from "lucide-react"
import { profile } from "../data/content"

const EASE = [0.16, 1, 0.3, 1] as const

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease: EASE } },
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  // Apple-style: content drifts up, scales down, and fades as you scroll past
  const y = useTransform(scrollYProgress, [0, 1], [0, -120])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} id="top" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Atmospheric background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-1/4 left-1/2 h-[80vh] w-[80vh] -translate-x-1/2 rounded-full bg-accent/12 blur-[120px]" />
        <div className="absolute bottom-0 right-[10%] h-[40vh] w-[40vh] rounded-full bg-[#7c8cff]/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)",
          }}
        />
      </div>

      <motion.div
        style={{ y, scale, opacity }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8"
      >
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-4 py-1.5 text-sm text-mist backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Available for new opportunities
          </motion.div>

          <motion.p variants={item} className="mb-4 font-mono text-sm tracking-widest text-fog uppercase">
            {profile.role}
          </motion.p>

          <motion.h1
            variants={item}
            className="text-balance text-[clamp(3rem,11vw,9rem)] font-semibold leading-[0.92] tracking-[-0.04em]"
          >
            <span className="sheen bg-gradient-to-r from-snow via-mist to-snow bg-clip-text text-transparent">
              {profile.name}
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-2xl text-balance text-lg leading-relaxed text-mist sm:text-xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-snow px-6 py-3 font-medium text-ink transition-transform hover:scale-[1.03] active:scale-95"
            >
              View my work
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <div className="flex items-center gap-2">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid size-11 place-items-center rounded-full border border-line text-mist transition-all hover:border-snow hover:text-snow"
              >
                <Github className="size-5" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid size-11 place-items-center rounded-full border border-line text-mist transition-all hover:border-snow hover:text-snow"
              >
                <Linkedin className="size-5" />
              </a>
            </div>
            <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-fog">
              <MapPin className="size-4" />
              {profile.location}
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-fog"
        >
          <span className="font-mono text-[11px] tracking-widest uppercase">Scroll</span>
          <ArrowDown className="size-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
