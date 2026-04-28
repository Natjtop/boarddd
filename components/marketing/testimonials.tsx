"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { Quote } from "lucide-react"
import { SectionHeading } from "./section-heading"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    quote:
      "We replaced three tools with Stacka. Our standups dropped from 25 min to 7 min — and we ship twice as often.",
    name: "Maya Rao",
    title: "Head of Product, Northwind",
    tone: "bg-amber-200 text-amber-900",
    initials: "MR",
  },
  {
    quote:
      "The AI copilot writes better release notes than I do. The roadmap finally reflects reality.",
    name: "Jordan Veil",
    title: "VP Engineering, Lumen",
    tone: "bg-blue-200 text-blue-900",
    initials: "JV",
  },
  {
    quote:
      "Multiplayer that actually feels native. It's the first kanban our designers don't roll their eyes at.",
    name: "Tomás Yañez",
    title: "Design Lead, Plover",
    tone: "bg-emerald-200 text-emerald-900",
    initials: "TY",
  },
  {
    quote:
      "Migrated 4,200 cards from Trello in one click. The Slack and GitHub sync is bidirectional — finally.",
    name: "Anya Novik",
    title: "Founder, Helix Studio",
    tone: "bg-violet-200 text-violet-900",
    initials: "AN",
  },
  {
    quote:
      "Automations that read like English. No more YAML, no more workflow consultants.",
    name: "Diego Lema",
    title: "Engineering Manager, Fortis",
    tone: "bg-rose-200 text-rose-900",
    initials: "DL",
  },
  {
    quote:
      "Stacka is the rare tool where every release makes my team faster, not busier.",
    name: "Priya Reddy",
    title: "COO, Cardinal",
    tone: "bg-slate-200 text-slate-800",
    initials: "PR",
  },
]

export function Testimonials() {
  return (
    <section className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="Loved by builders"
          title={
            <>
              Teams ship{" "}
              <CountUp value={3.4} suffix="×" decimals={1} />{" "}
              faster on Stacka.
            </>
          }
          description="From two-person studios to 4,000-engineer orgs — Stacka scales without losing the calm."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
              whileHover={{ y: -4 }}
              className="card-lift relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6"
            >
              <Quote
                aria-hidden
                className="absolute right-5 top-5 h-8 w-8 text-primary/15"
              />
              <blockquote className="text-[15px] leading-relaxed text-foreground">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className={cn(
                    "inline-flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold",
                    t.tone,
                  )}
                  aria-hidden
                >
                  {t.initials}
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.title}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          className="mt-14 grid grid-cols-2 divide-border rounded-2xl border border-border bg-card sm:grid-cols-4 sm:divide-x sm:[&>*+*]:border-l-0"
        >
          {[
            { v: "12k+", l: "Active teams" },
            { v: "98", l: "NPS score" },
            { v: "60ms", l: "Median sync" },
            { v: "99.99%", l: "Uptime SLA" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="px-6 py-7 text-center"
            >
              <p className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {s.v}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {s.l}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function CountUp({
  value,
  suffix = "",
  decimals = 0,
}: {
  value: number
  suffix?: string
  decimals?: number
}) {
  const reduce = useReducedMotion()
  const [n, setN] = React.useState(reduce ? value : 0)
  const ref = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    if (reduce) return
    const el = ref.current
    if (!el) return
    let started = false
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true
          const start = performance.now()
          const dur = 1100
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / dur)
            const eased = 1 - Math.pow(1 - p, 3)
            setN(value * eased)
            if (p < 1) requestAnimationFrame(tick)
            else setN(value)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [value, reduce])

  return (
    <span ref={ref} className="font-serif italic font-normal text-primary">
      {n.toFixed(decimals)}
      {suffix}
    </span>
  )
}
