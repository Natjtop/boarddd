import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AnnouncementBar } from "@/components/site/announcement-bar"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { Testimonials } from "@/components/marketing/testimonials"
import { CtaSection } from "@/components/marketing/cta"
import { Reveal, StaggerGroup, StaggerItem } from "@/components/marketing/reveal"
import { GradientMesh } from "@/components/marketing/gradient-mesh"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Customers",
  description:
    "How modern teams ship faster on Stacka — case studies from product, design, and engineering orgs.",
}

const stories = [
  {
    company: "Northwind",
    headline: "Replaced three tools, doubled shipping velocity",
    metric: "2.4×",
    metricLabel: "more releases / quarter",
    industry: "Fintech",
    size: "120 people",
    tone: "from-amber-100 to-amber-50",
  },
  {
    company: "Lumen",
    headline: "AI Copilot writes their release notes — and standups",
    metric: "−18h",
    metricLabel: "saved per week",
    industry: "Developer tools",
    size: "60 people",
    tone: "from-blue-100 to-blue-50",
  },
  {
    company: "Plover",
    headline: "Designers and engineers, finally on the same board",
    metric: "98",
    metricLabel: "internal NPS",
    industry: "Design agency",
    size: "30 people",
    tone: "from-emerald-100 to-emerald-50",
  },
  {
    company: "Helix Studio",
    headline: "Migrated 4,200 cards from Trello in one click",
    metric: "5 min",
    metricLabel: "to fully migrated",
    industry: "Web3",
    size: "14 people",
    tone: "from-violet-100 to-violet-50",
  },
  {
    company: "Fortis",
    headline: "Killed YAML automations — saved a full FTE",
    metric: "1 FTE",
    metricLabel: "reclaimed",
    industry: "Healthcare",
    size: "400 people",
    tone: "from-rose-100 to-rose-50",
  },
  {
    company: "Cardinal",
    headline: "Every release notes the COO actually reads",
    metric: "100%",
    metricLabel: "exec adoption",
    industry: "Marketplaces",
    size: "240 people",
    tone: "from-slate-100 to-slate-50",
  },
]

export default function CustomersPage() {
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
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Customers
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-6xl md:text-7xl">
                The teams behind the work{" "}
                <span className="font-serif italic font-normal text-primary">
                  you use every day.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                From two-person studios to 4,000-engineer organizations, Stacka is
                the connective tissue for shipping teams.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Stories grid */}
        <section className="pb-20">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <StaggerGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {stories.map((s) => (
                <StaggerItem key={s.company}>
                  <Link
                    href="#"
                    className="card-lift glow-on-hover group relative block overflow-hidden rounded-2xl border border-border bg-card"
                  >
                    <div
                      className={cn(
                        "relative h-44 overflow-hidden bg-gradient-to-br p-6 sm:h-52",
                        s.tone,
                      )}
                    >
                      <p className="font-serif text-3xl font-normal text-foreground/80">
                        {s.company}
                      </p>
                      <div className="absolute bottom-6 left-6">
                        <p className="text-5xl font-semibold tracking-tight text-foreground">
                          {s.metric}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-[0.14em] text-foreground/70">
                          {s.metricLabel}
                        </p>
                      </div>
                      {/* Subtle shimmer on hover */}
                      <span
                        aria-hidden
                        className="pointer-events-none absolute -inset-x-1/2 inset-y-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                        {s.industry} · {s.size}
                      </p>
                      <p className="mt-3 text-lg font-semibold leading-snug text-foreground">
                        {s.headline}
                      </p>
                      <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                        Read story
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </p>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        <Testimonials />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  )
}
