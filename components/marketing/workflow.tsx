"use client"

import { motion, useReducedMotion } from "motion/react"
import { CheckCircle2 } from "lucide-react"

const steps = [
  {
    n: "01",
    title: "Capture",
    body: "Inbox, email-to-card, web clipper, Slack threads — everything lands in one trusted place.",
    bullets: ["Email-to-board", "Slack thread import", "Web clipper", "Voice notes"],
  },
  {
    n: "02",
    title: "Organize",
    body: "Boards, sub-tasks, dependencies, custom fields. Designed so PMs and engineers actually use the same view.",
    bullets: ["Sub-tasks", "Dependencies", "Custom fields", "Smart filters"],
  },
  {
    n: "03",
    title: "Ship",
    body: "Automate the boring parts. Standups, releases, retros — generated automatically from real activity.",
    bullets: ["Auto standups", "Release notes", "Retro digest", "Velocity charts"],
  },
]

export function WorkflowSection() {
  const reduce = useReducedMotion()
  return (
    <section className="relative isolate overflow-hidden bg-surface-dark py-20 text-surface-dark-foreground sm:py-28 lg:py-32">
      <div className="absolute inset-0 -z-10 bg-grid opacity-[0.06]" aria-hidden />
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_50%_50%_at_50%_0%,color-mix(in_oklab,var(--primary)_24%,transparent),transparent_70%)]"
      />
      {!reduce && (
        <motion.div
          aria-hidden
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 left-1/2 -z-10 h-96 w-[60%] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
        />
      )}

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            How it works
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            From thought to{" "}
            <span className="font-serif italic font-normal text-primary">shipped</span>
            , in one quiet flow.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-4 text-pretty text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Three principles power every Stacka workspace — capture quickly,
            organize once, ship continuously.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
              whileHover={!reduce ? { y: -4 } : undefined}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur transition-colors hover:border-white/20"
            >
              {/* Hover glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(circle at 30% 0%, color-mix(in oklab, var(--primary) 22%, transparent), transparent 60%)",
                }}
              />
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-4xl font-normal text-primary">
                  {s.n}
                </span>
                <h3 className="text-xl font-semibold text-white">{s.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{s.body}</p>
              <ul className="mt-5 space-y-2">
                {s.bullets.map((b, bi) => (
                  <motion.li
                    key={b}
                    initial={{ opacity: 0, x: -6 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.12 + bi * 0.05 + 0.2 }}
                    className="flex items-center gap-2 text-sm text-white/85"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {b}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
