"use client"

import * as React from "react"
import { motion, useScroll, useSpring, useTransform } from "motion/react"
import { cn } from "@/lib/utils"

type Entry = {
  date: string
  version: string
  tag: string
  title: string
  body: string
  highlights: string[]
}

const tagTone: Record<string, string> = {
  Major: "bg-primary/15 text-primary",
  Feature: "bg-emerald-100 text-emerald-800",
  Polish: "bg-blue-100 text-blue-800",
  Fix: "bg-amber-100 text-amber-800",
}

export function ChangelogTimeline({ entries }: { entries: Entry[] }) {
  const ref = React.useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 25%"],
  })
  const fill = useSpring(scrollYProgress, { stiffness: 80, damping: 22 })
  const height = useTransform(fill, [0, 1], ["0%", "100%"])

  return (
    <ol ref={ref} className="relative pl-8">
      {/* Timeline track */}
      <span
        aria-hidden
        className="absolute left-0 top-1 h-full w-px bg-border"
      />
      <motion.span
        aria-hidden
        style={{ height }}
        className="absolute left-0 top-1 w-px bg-primary"
      />

      {entries.map((e, i) => (
        <motion.li
          key={e.version}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: i * 0.04, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative mb-12"
        >
          <span
            className="absolute -left-[37px] top-1 inline-flex h-4 w-4 items-center justify-center rounded-full border-4 border-background bg-primary"
            aria-hidden
          >
            {i === 0 && (
              <span className="absolute inset-0 animate-ping rounded-full bg-primary/60" />
            )}
          </span>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <time className="font-mono text-muted-foreground">{e.date}</time>
            <span className="rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              v{e.version}
            </span>
            <span
              className={cn(
                "rounded-md px-1.5 py-0.5 text-[10px] font-medium",
                tagTone[e.tag],
              )}
            >
              {e.tag}
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
            {e.title}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            {e.body}
          </p>
          <ul className="mt-4 space-y-1.5 text-sm text-foreground">
            {e.highlights.map((h, hi) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: -6 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.1 + hi * 0.04 }}
                className="flex items-start gap-2"
              >
                <span className="mt-2 inline-block h-1 w-1 flex-none rounded-full bg-foreground/50" />
                {h}
              </motion.li>
            ))}
          </ul>
        </motion.li>
      ))}
    </ol>
  )
}
