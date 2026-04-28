import type { Metadata } from "next"
import Link from "next/link"
import {
  Bot,
  Calendar,
  Filter,
  GitBranch,
  Globe,
  Keyboard,
  Lock,
  MessageSquare,
  Sparkles,
  Timer,
  Users,
  Workflow,
} from "lucide-react"
import { AnnouncementBar } from "@/components/site/announcement-bar"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { Integrations } from "@/components/marketing/integrations"
import { CtaSection } from "@/components/marketing/cta"
import { Reveal, StaggerGroup, StaggerItem } from "@/components/marketing/reveal"
import { GradientMesh } from "@/components/marketing/gradient-mesh"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Features",
  description:
    "Real-time boards, AI copilot, automations, timeline, integrations and enterprise security — every Stacka feature, in one place.",
}

const featureGroups = [
  {
    title: "Plan",
    description: "Capture work and shape it into a clear plan.",
    items: [
      {
        icon: Sparkles,
        name: "Smart capture",
        body: "Email-to-card, web clipper, voice notes, Slack import.",
      },
      {
        icon: Filter,
        name: "Custom fields & filters",
        body: "Status, priority, owner, ARR, anything. Save filters as views.",
      },
      {
        icon: Calendar,
        name: "Timeline & dependencies",
        body: "Drag bars, snap to dates, cascade changes through dependencies.",
      },
      {
        icon: Users,
        name: "Sub-tasks & checklists",
        body: "Break down work without creating ticket sprawl.",
      },
    ],
  },
  {
    title: "Collaborate",
    description: "Stay in flow with your team — without meetings.",
    items: [
      {
        icon: MessageSquare,
        name: "Threaded comments",
        body: "@mention, react, resolve. Inline on any field, not just cards.",
      },
      {
        icon: Timer,
        name: "Live presence",
        body: "Cursors, follow-mode, focus sessions — multiplayer that feels native.",
      },
      {
        icon: Keyboard,
        name: "Command bar",
        body: "⌘K does everything: jump, create, assign, automate.",
      },
      {
        icon: GitBranch,
        name: "Versioned boards",
        body: "Time-travel any board with one keystroke. No more lost work.",
      },
    ],
  },
  {
    title: "Automate",
    description: "Let Stacka handle the boring parts.",
    items: [
      {
        icon: Bot,
        name: "AI Copilot",
        body: "Summaries, draft cards, generate retros — all grounded in your data.",
      },
      {
        icon: Workflow,
        name: "Automations in plain English",
        body: "When this → do that. Versioned, branchable, testable.",
      },
      {
        icon: Globe,
        name: "Public API & webhooks",
        body: "Versioned REST + GraphQL. Build internal tools in hours.",
      },
      {
        icon: Lock,
        name: "SSO, audit logs, region pin",
        body: "Enterprise-ready security without an enterprise contract.",
      },
    ],
  },
]

export default function FeaturesPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative isolate overflow-hidden py-16 sm:py-24 lg:py-28">
          <GradientMesh className="-z-10" />
          <div
            className="absolute inset-0 -z-10 bg-dotted mask-radial-fade opacity-50"
            aria-hidden
          />
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Product
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-6xl md:text-7xl">
                Every detail{" "}
                <span className="font-serif italic font-normal text-primary">
                  pixel-engineered
                </span>{" "}
                for shipping teams.
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Stacka isn&apos;t Trello with a fresh coat of paint. It&apos;s a
                modern project platform — boards, timelines, automations, and AI —
                built on a real-time edge engine.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-foreground text-background hover:bg-foreground/90"
                >
                  <Link href="/signup">Start for free</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full">
                  <Link href="/pricing">See pricing</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Feature groups */}
        {featureGroups.map((group, gi) => (
          <section
            key={group.title}
            className={
              gi % 2 === 1
                ? "border-y border-border bg-secondary/40 py-16 sm:py-20 lg:py-24"
                : "py-16 sm:py-20 lg:py-24"
            }
          >
            <div className="mx-auto max-w-7xl px-4 lg:px-8">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-4">
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
                    {group.title}
                  </span>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    {group.description}
                  </h2>
                </Reveal>
                <div className="lg:col-span-8">
                  <StaggerGroup className="grid gap-4 sm:grid-cols-2">
                    {group.items.map((it) => {
                      const Icon = it.icon
                      return (
                        <StaggerItem key={it.name}>
                          <div className="card-lift glow-on-hover h-full rounded-2xl border border-border bg-card p-6">
                            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-foreground">
                              <Icon className="h-5 w-5" />
                            </div>
                            <h3 className="mt-4 text-base font-semibold text-foreground">
                              {it.name}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                              {it.body}
                            </p>
                          </div>
                        </StaggerItem>
                      )
                    })}
                  </StaggerGroup>
                </div>
              </div>
            </div>
          </section>
        ))}

        <Integrations />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  )
}
