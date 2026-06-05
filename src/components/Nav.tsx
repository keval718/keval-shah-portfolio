import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { profile } from "../data/content"

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-all duration-500 sm:px-8 ${
          scrolled ? "my-2 rounded-2xl border border-line bg-ink-soft/70 py-2.5 backdrop-blur-xl" : "py-5"
        }`}
        style={{ maxWidth: scrolled ? "62rem" : "72rem" }}
      >
        <a href="#top" className="group flex items-center gap-2 font-medium tracking-tight">
          <span className="grid size-7 place-items-center rounded-lg bg-snow font-semibold text-ink">K</span>
          <span className="text-snow">{profile.name.split(" ")[0]}</span>
        </a>

        <nav className="hidden items-center gap-7 text-sm md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-mist transition-colors hover:text-snow"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={`mailto:${profile.email}`}
          className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-snow transition-all hover:border-accent hover:bg-accent/10"
        >
          Get in touch
        </a>
      </div>
    </motion.header>
  )
}
