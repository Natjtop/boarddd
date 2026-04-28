"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  Bot,
  CalendarRange,
  GitBranch,
  Globe2,
  Keyboard,
  Layers,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react"
import { SectionHeading } from "./section-heading"
import { cn } from "@/lib/utils"

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function FeaturesBento() {
  return (
    <section className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="Built for momentum"
          title={
            <>
              Every detail engineered for{" "}
              <span className="font-serif italic font-normal">flow</span>.
            </>
          }
          description="From keystrokes to ship-it moments — Stacka removes the friction that makes other tools feel like work."
        />

        <div className="mt-12 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-6 md:auto-rows-[minmax(220px,auto)] lg:mt-14">
          {/* Big feature: AI copilot */}
          <BentoCard
            className="md:col-span-4"
            initialDelay={0}
            icon={<Bot className="h-5 w-5" />}
            title="AI Copilot that knows your roadmap"
            description="Auto-summarize boards, draft tickets from a sentence, and ask follow-up questions across every project."
          >
            <AICopilotPreview />
          </BentoCard>

          {/* Real-time */}
          <BentoCard
            className="md:col-span-2"
            initialDelay={0.05}
            icon={<Zap className="h-5 w-5" />}
            title="Real-time, every cursor, every keystroke"
            description="Multiplayer that feels native — boards, comments, and edits sync in under 60ms."
          >
            <RealtimeAvatars />
          </BentoCard>

          {/* Views */}
          <BentoCard
            className="md:col-span-2"
            initialDelay={0.08}
            icon={<Layers className="h-5 w-5" />}
            title="One source. Five views."
            description="Board, Timeline, Calendar, Table, and Backlog — all powered by the same data."
          >
            <ViewsCycler />
          </BentoCard>

          {/* Automations */}
          <BentoCard
            className="md:col-span-2"
            initialDelay={0.12}
            icon={<Workflow className="h-5 w-5" />}
            title="Automations without the YAML"
            description="When this happens → do that. Compose triggers in plain English, version with Git."
          >
            <AutomationLines />
          </BentoCard>

          {/* Timeline */}
          <BentoCard
            className="md:col-span-2"
            initialDelay={0.14}
            icon={<CalendarRange className="h-5 w-5" />}
            title="Roadmaps that don't lie"
            description="Drag, snap, depend. A timeline that reflects reality — not aspirations."
          >
            <TimelineBars />
          </BentoCard>

          {/* Keyboard */}
          <BentoCard
            className="md:col-span-2"
            initialDelay={0.16}
            icon={<Keyboard className="h-5 w-5" />}
            title="Built for keyboards"
            description="Command-bar everything. 60+ shortcuts, customizable, never lifts your hands."
          >
            <KeyboardKeys />
          </BentoCard>

          {/* Integrations */}
          <BentoCard
            className="md:col-span-3"
            initialDelay={0.2}
            icon={<GitBranch className="h-5 w-5" />}
            title="Lives where your team lives"
            description="GitHub, Slack, Figma, Linear, Notion, Loom — bidirectional, not just embeds."
          >
            <IntegrationGrid />
          </BentoCard>

          {/* Global */}
          <BentoCard
            className="md:col-span-3"
            initialDelay={0.22}
            icon={<Globe2 className="h-5 w-5" />}
            title="SOC 2 · GDPR · Enterprise SSO"
            description="Region pinning, audit logs, custom roles, and SAML — secure by default, configurable for the rest."
          >
            <ComplianceBadges />
          </BentoCard>
        </div>
      </div>
    </section>
  )
}

/* ---------- Bento Card primitive ---------- */

function BentoCard({
  className,
  icon,
  title,
  description,
  children,
  initialDelay = 0,
}: {
  className?: string
  icon: React.ReactNode
  title: string
  description: string
  children?: React.ReactNode
  initialDelay?: number
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: initialDelay, ease: [0.2, 0.7, 0.2, 1] }}
      className={cn(
        "card-lift glow-on-hover group relative overflow-hidden rounded-2xl border border-border bg-card p-6",
        className,
      )}
    >
      <div className="flex items-center gap-2 text-primary">
        {icon}
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          Feature
        </span>
      </div>
      <h3 className="mt-4 text-balance text-xl font-semibold tracking-tight text-foreground">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
      {children}
    </motion.div>
  )
}

/* ---------- Mini animations per card ---------- */

function AICopilotPreview() {
  const reduce = useReducedMotion()
  const [showResponse, setShowResponse] = React.useState(false)
  React.useEffect(() => {
    if (reduce) {
      setShowResponse(true)
      return
    }
    const t = setTimeout(() => setShowResponse(true), 900)
    return () => clearTimeout(t)
  }, [reduce])

  return (
    <div className="mt-6 space-y-2">
      <ChatBubble side="user">
        Summarize what shipped in Q3 and what slipped to Q4.
      </ChatBubble>
      {!showResponse ? (
        <div className="flex">
          <div className="inline-flex items-center gap-1.5 rounded-2xl border border-border bg-background px-3 py-2">
            <Dot delay={0} />
            <Dot delay={0.15} />
            <Dot delay={0.3} />
          </div>
        </div>
      ) : (
        <ChatBubble side="ai">
          <span className="font-medium text-foreground">12 cards shipped</span>{" "}
          across <em>Billing</em>, <em>Onboarding</em>, and{" "}
          <em>Mobile</em>. 3 cards moved to Q4 — all blocked on{" "}
          <span className="text-primary">Stripe migration</span>.
        </ChatBubble>
      )}
    </div>
  )
}

function Dot({ delay = 0 }: { delay?: number }) {
  return (
    <motion.span
      initial={{ opacity: 0.3, y: 0 }}
      animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
      transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay }}
      className="inline-block h-1.5 w-1.5 rounded-full bg-foreground/60"
    />
  )
}

function ChatBubble({
  side,
  children,
}: {
  side: "user" | "ai"
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
      className={cn("flex", side === "user" ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3 py-2 text-[13px] leading-snug",
          side === "user"
            ? "bg-foreground text-background"
            : "border border-border bg-background text-foreground",
        )}
      >
        {children}
      </div>
    </motion.div>
  )
}

function RealtimeAvatars() {
  const avatars = [
    { initials: "MR", tone: "bg-amber-200 text-amber-900" },
    { initials: "JV", tone: "bg-blue-200 text-blue-900" },
    { initials: "TY", tone: "bg-emerald-200 text-emerald-900" },
    { initials: "AN", tone: "bg-violet-200 text-violet-900" },
    { initials: "DL", tone: "bg-rose-200 text-rose-900" },
  ]
  return (
    <div className="mt-5 flex items-center gap-1.5">
      {avatars.map((a, i) => (
        <motion.span
          key={a.initials}
          initial={{ opacity: 0, y: 8, scale: 0.85 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.45,
            delay: i * 0.08,
            ease: [0.2, 0.7, 0.2, 1],
          }}
          className={cn(
            "relative inline-flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-semibold ring-2 ring-card",
            a.tone,
          )}
        >
          {a.initials}
          {i === 0 && (
            <span className="absolute -bottom-0.5 -right-0.5 inline-flex h-2 w-2 items-center justify-center rounded-full bg-emerald-500 ring-2 ring-card">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
            </span>
          )}
        </motion.span>
      ))}
      <span className="ml-1 text-xs text-muted-foreground">+12 online</span>
    </div>
  )
}

function ViewsCycler() {
  const reduce = useReducedMotion()
  const views = ["Board", "Timeline", "Calendar", "Table", "Inbox"] as const
  const [active, setActive] = React.useState(0)
  React.useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setActive((a) => (a + 1) % views.length), 1800)
    return () => clearInterval(id)
  }, [reduce, views.length])

  return (
    <div className="mt-5 grid grid-cols-5 gap-1.5">
      {views.map((v, i) => (
        <motion.div
          key={v}
          animate={{
            backgroundColor:
              i === active ? "var(--foreground)" : "var(--background)",
            color:
              i === active ? "var(--background)" : "var(--muted-foreground)",
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="rounded-md border border-border px-1.5 py-1 text-center text-[10px] font-medium"
        >
          {v}
        </motion.div>
      ))}
    </div>
  )
}

function AutomationLines() {
  const lines = [
    { kw: "when", text: "card moved → Done" },
    { kw: "do", text: "notify #engineering" },
    { kw: "do", text: "create release entry" },
  ]
  return (
    <div className="mt-5 space-y-1.5 font-mono text-[11px] text-muted-foreground">
      {lines.map((l, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -6 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.08 + 0.1 }}
          className="rounded-md bg-muted px-2 py-1"
        >
          <span className="text-primary">{l.kw}</span> {l.text}
        </motion.div>
      ))}
    </div>
  )
}

function TimelineBars() {
  const bars = [
    { w: 55, left: 0, color: "bg-primary/80" },
    { w: 35, left: 30, color: "bg-violet-400/80" },
    { w: 45, left: 20, color: "bg-blue-400/80" },
  ]
  return (
    <div className="mt-5 space-y-1.5">
      {bars.map((b, i) => (
        <div key={i} className="relative h-2 rounded-full bg-muted">
          <motion.span
            initial={{ width: 0 }}
            whileInView={{ width: `${b.w}%` }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.9,
              delay: i * 0.12 + 0.1,
              ease: [0.2, 0.7, 0.2, 1],
            }}
            className={cn("absolute top-0 h-2 rounded-full", b.color)}
            style={{ left: `${b.left}%` }}
          />
        </div>
      ))}
    </div>
  )
}

function KeyboardKeys() {
  const reduce = useReducedMotion()
  const [pressed, setPressed] = React.useState<number | null>(null)
  React.useEffect(() => {
    if (reduce) return
    let i = 0
    const id = setInterval(() => {
      setPressed(i % 2)
      setTimeout(() => setPressed(null), 220)
      i++
    }, 1900)
    return () => clearInterval(id)
  }, [reduce])

  return (
    <div className="mt-5 flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
      {["⌘", "K"].map((k, i) => (
        <motion.kbd
          key={k}
          animate={
            pressed === i
              ? { y: 1, boxShadow: "0 1px 0 0 rgba(0,0,0,0.06)" }
              : { y: 0, boxShadow: "0 2px 0 0 rgba(0,0,0,0.04)" }
          }
          transition={{ duration: 0.15 }}
          className="rounded-md border border-border bg-background px-2 py-1 shadow-sm"
        >
          {k}
        </motion.kbd>
      ))}
      <span className="text-muted-foreground/70">— search anything</span>
    </div>
  )
}

function IntegrationGrid() {
  const items = ["GitHub", "Slack", "Figma", "Linear", "Notion", "Loom"]
  return (
    <div className="mt-5 grid grid-cols-6 gap-2">
      {items.map((n, i) => (
        <motion.div
          key={n}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
          whileHover={{ y: -2 }}
          className="flex h-10 items-center justify-center rounded-md border border-border bg-background text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
        >
          {n}
        </motion.div>
      ))}
    </div>
  )
}

function ComplianceBadges() {
  const items = ["SOC 2", "GDPR", "ISO 27001", "HIPAA-ready", "SAML SSO", "SCIM"]
  return (
    <AnimatePresence>
      <div className="mt-5 flex flex-wrap items-center gap-1.5">
        {items.map((b, i) => (
          <motion.span
            key={b}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
          >
            <Sparkles className="h-3 w-3 text-primary" />
            {b}
          </motion.span>
        ))}
      </div>
    </AnimatePresence>
  )
}
