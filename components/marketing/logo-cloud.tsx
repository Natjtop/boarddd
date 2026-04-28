"use client"

import { motion } from "motion/react"

const logos = [
  "Northwind",
  "Lumen",
  "Plover",
  "Acme Co.",
  "Helix",
  "Fortis",
  "Cardinal",
  "Strato",
  "Vega",
  "Mercator",
]

export function LogoCloud() {
  return (
    <section className="border-y border-border bg-background py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground"
        >
          Trusted by 12,000+ teams across 80 countries
        </motion.p>
        <div className="pause-on-hover relative overflow-hidden mask-x-fade">
          <div className="flex w-max animate-marquee items-center gap-14">
            {[...logos, ...logos].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="whitespace-nowrap font-serif text-2xl font-normal tracking-tight text-foreground/55 transition-colors hover:text-foreground sm:text-3xl"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
