import type { Metadata } from "next"
import { AnnouncementBar } from "@/components/site/announcement-bar"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { CtaSection } from "@/components/marketing/cta"
import { Reveal } from "@/components/marketing/reveal"
import { GradientMesh } from "@/components/marketing/gradient-mesh"
import { ChangelogTimeline } from "@/components/marketing/changelog-timeline"

export const metadata: Metadata = {
  title: "Changelog",
  description: "Stacka product updates — every shipped change, in one place.",
}

const entries = [
  {
    date: "Aug 12, 2026",
    version: "2.0",
    tag: "Major",
    title: "Stacka 2.0 — AI Copilot, Timeline, and Automations",
    body: "The biggest release in our history. AI Copilot understands every board, Timeline rivals Gantt tools, and Automations now read like English.",
    highlights: [
      "AI Copilot — board summaries, draft cards, NL queries",
      "Timeline view with dependencies and snap-to-grid",
      "No-code automations with versioning",
      "60% faster sync engine on the edge",
    ],
  },
  {
    date: "Jul 28, 2026",
    version: "1.18",
    tag: "Feature",
    title: "Custom roles & SCIM provisioning",
    body: "Granular permissions for the way modern security teams actually work — without an enterprise contract.",
    highlights: [
      "Custom role builder with 40+ scopes",
      "SCIM 2.0 provisioning",
      "Audit log streaming to Datadog & Splunk",
    ],
  },
  {
    date: "Jul 14, 2026",
    version: "1.17",
    tag: "Feature",
    title: "GitHub bidirectional sync",
    body: "Issues, PRs, and review status now flow both ways — no more stale boards.",
    highlights: [
      "Two-way comment sync",
      "Auto-link branches via card ID",
      "Review status as card field",
    ],
  },
  {
    date: "Jun 30, 2026",
    version: "1.16",
    tag: "Polish",
    title: "Command bar speed pass",
    body: "Shaved 80ms off ⌘K. Fuzzy matching across boards, automations, and people.",
    highlights: [
      "<60ms p99 open time",
      "New scoped queries (b:, t:, @)",
      "Recents pinned to top",
    ],
  },
  {
    date: "Jun 16, 2026",
    version: "1.15",
    tag: "Feature",
    title: "Public REST API v2",
    body: "Versioned, OpenAPI-described, with cursor-based pagination and event streams.",
    highlights: [
      "OpenAPI 3.1 spec",
      "Webhooks with HMAC signing",
      "10k req/min on Team, custom on Enterprise",
    ],
  },
]

export default function ChangelogPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <section className="relative isolate overflow-hidden py-16 sm:py-24 lg:py-28">
          <GradientMesh className="-z-10" />
          <div
            className="absolute inset-0 -z-10 bg-dotted mask-radial-fade opacity-50"
            aria-hidden
          />
          <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Changelog
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
                Every change,{" "}
                <span className="font-serif italic font-normal text-primary">
                  shipped in the open.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                We ship every weekday. Subscribe to the RSS feed or follow{" "}
                <span className="font-medium text-foreground">@stackahq</span>.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto max-w-3xl px-4 lg:px-8">
            <ChangelogTimeline entries={entries} />

            <Reveal>
              <div
                id="roadmap"
                className="mt-16 rounded-2xl border border-border bg-card p-8"
              >
                <h3 className="text-lg font-semibold text-foreground">
                  What&apos;s next
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Public roadmap, voting, and live progress — see what we&apos;re
                  shipping next quarter and tell us what to prioritize.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <CtaSection />
      </main>
      <SiteFooter />
    </>
  )
}
