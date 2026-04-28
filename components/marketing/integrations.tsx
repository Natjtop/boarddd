"use client"

import { motion } from "motion/react"
import { SectionHeading } from "./section-heading"
import { cn } from "@/lib/utils"

const integrations = [
  { name: "GitHub", desc: "PRs, branches, deploys", tone: "from-slate-100 to-slate-50" },
  { name: "Slack", desc: "Two-way thread sync", tone: "from-violet-100 to-violet-50" },
  { name: "Figma", desc: "Live frame previews", tone: "from-rose-100 to-rose-50" },
  { name: "Linear", desc: "Bidirectional issues", tone: "from-blue-100 to-blue-50" },
  { name: "Notion", desc: "Doc embeds & sync", tone: "from-stone-100 to-stone-50" },
  { name: "Loom", desc: "Video updates inline", tone: "from-violet-100 to-violet-50" },
  { name: "Sentry", desc: "Auto-incident cards", tone: "from-fuchsia-100 to-fuchsia-50" },
  { name: "PostHog", desc: "Funnels in cards", tone: "from-amber-100 to-amber-50" },
  { name: "Stripe", desc: "Revenue boards", tone: "from-indigo-100 to-indigo-50" },
  { name: "Vercel", desc: "Deploy status", tone: "from-zinc-100 to-zinc-50" },
  { name: "Zapier", desc: "5,000+ connectors", tone: "from-orange-100 to-orange-50" },
  { name: "REST API", desc: "Public, versioned", tone: "from-emerald-100 to-emerald-50" },
]

export function Integrations() {
  return (
    <section id="integrations" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="Plays well with everyone"
          title={
            <>
              100+ integrations.{" "}
              <span className="font-serif italic font-normal">Zero</span> data lock-in.
            </>
          }
          description="Stacka is the connective tissue between the tools your team already loves."
        />

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.04 } },
          }}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:mt-14 lg:grid-cols-6"
        >
          {integrations.map((it) => (
            <motion.li
              key={it.name}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="card-lift glow-on-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-5"
            >
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-foreground",
                  it.tone,
                )}
              >
                <span className="text-sm font-semibold">{it.name.slice(0, 2)}</span>
              </div>
              <div className="mt-6">
                <p className="text-sm font-semibold text-foreground">{it.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {it.desc}
                </p>
              </div>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
