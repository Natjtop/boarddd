"use client"

import * as React from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "./section-heading"
import { Magnetic } from "./magnetic"
import { cn } from "@/lib/utils"

type Tier = {
  name: string
  monthly: number | "Custom"
  annual: number | "Custom"
  cadence: string
  description: string
  features: string[]
  cta: { label: string; href: string }
  highlight?: boolean
  badge?: string
}

const tiers: Tier[] = [
  {
    name: "Free",
    monthly: 0,
    annual: 0,
    cadence: "forever",
    description: "For tiny teams getting started.",
    features: [
      "Up to 10 collaborators",
      "Unlimited boards & cards",
      "5 automation runs / mo",
      "Mobile + desktop apps",
    ],
    cta: { label: "Start free", href: "/signup" },
  },
  {
    name: "Team",
    monthly: 12,
    annual: 9,
    cadence: "user / month",
    description: "Everything modern teams need to ship.",
    features: [
      "Unlimited automations & views",
      "AI Copilot — 1,000 actions / mo",
      "All integrations (GitHub, Slack…)",
      "Roles, audit log, SAML SSO",
      "Priority support",
    ],
    cta: { label: "Start 14-day trial", href: "/signup" },
    highlight: true,
    badge: "Most popular",
  },
  {
    name: "Enterprise",
    monthly: "Custom",
    annual: "Custom",
    cadence: "talk to sales",
    description: "For orgs with real security & scale needs.",
    features: [
      "Unlimited AI Copilot",
      "SCIM, custom roles, region pinning",
      "99.99% uptime SLA",
      "Dedicated CSM & onboarding",
      "Custom contracts & DPA",
    ],
    cta: { label: "Contact sales", href: "/contact" },
  },
]

export function PricingTeaser() {
  const [annual, setAnnual] = React.useState(true)

  return (
    <section id="pricing" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Simple pricing.{" "}
              <span className="font-serif italic font-normal">No surprises.</span>
            </>
          }
          description="Start free. Upgrade when your team is ready. No per-seat tax for guests, viewers, or stakeholders."
        />

        {/* Billing toggle */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Billing cadence"
            className="relative inline-flex items-center rounded-full border border-border bg-card p-1"
          >
            <span
              aria-hidden
              className={cn(
                "absolute inset-y-1 w-1/2 rounded-full bg-foreground transition-transform duration-400 ease-[cubic-bezier(0.2,0.7,0.2,1)]",
                annual ? "translate-x-full" : "translate-x-0",
              )}
            />
            <button
              type="button"
              role="tab"
              aria-selected={!annual}
              onClick={() => setAnnual(false)}
              className={cn(
                "relative z-10 px-4 py-1.5 text-xs font-medium transition-colors",
                !annual ? "text-background" : "text-muted-foreground",
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={annual}
              onClick={() => setAnnual(true)}
              className={cn(
                "relative z-10 inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium transition-colors",
                annual ? "text-background" : "text-muted-foreground",
              )}
            >
              Annual
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px]",
                  annual
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/15 text-primary",
                )}
              >
                −20%
              </span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {tiers.map((tier, i) => {
            const price = annual ? tier.annual : tier.monthly
            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
                whileHover={{ y: -4 }}
                className={cn(
                  "relative flex flex-col rounded-2xl border p-7 transition-shadow",
                  tier.highlight
                    ? "border-foreground/10 bg-foreground text-background shadow-2xl shadow-foreground/15"
                    : "border-border bg-card hover:shadow-soft",
                )}
              >
                {tier.badge && (
                  <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[11px] font-medium text-primary-foreground">
                    <Sparkles className="h-3 w-3" />
                    {tier.badge}
                  </span>
                )}
                <h3
                  className={cn(
                    "text-sm font-semibold uppercase tracking-[0.14em]",
                    tier.highlight ? "text-background/70" : "text-muted-foreground",
                  )}
                >
                  {tier.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={String(price)}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="text-5xl font-semibold tracking-tight"
                    >
                      {price === "Custom" ? "Custom" : `$${price}`}
                    </motion.span>
                  </AnimatePresence>
                  <span
                    className={cn(
                      "text-sm",
                      tier.highlight ? "text-background/60" : "text-muted-foreground",
                    )}
                  >
                    {tier.cadence}
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-2 text-sm",
                    tier.highlight ? "text-background/70" : "text-muted-foreground",
                  )}
                >
                  {tier.description}
                </p>
                <ul
                  className={cn(
                    "mt-6 flex-1 space-y-3 text-sm",
                    tier.highlight ? "text-background/90" : "text-foreground",
                  )}
                >
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 flex-none",
                          tier.highlight ? "text-primary" : "text-primary",
                        )}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Magnetic strength={0.18} className="mt-7 block">
                  <Button
                    asChild
                    className={cn(
                      "w-full rounded-full",
                      tier.highlight
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-foreground text-background hover:bg-foreground/90",
                    )}
                  >
                    <Link href={tier.cta.href}>{tier.cta.label}</Link>
                  </Button>
                </Magnetic>
              </motion.div>
            )
          })}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Save 20% on annual billing · Free for non-profits & open source
        </p>
      </div>
    </section>
  )
}
