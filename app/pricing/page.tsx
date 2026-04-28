import type { Metadata } from "next"
import { AnnouncementBar } from "@/components/site/announcement-bar"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PricingTeaser } from "@/components/marketing/pricing-teaser"
import { Faq } from "@/components/marketing/faq"
import { CtaSection } from "@/components/marketing/cta"
import { PricingMatrix } from "@/components/marketing/pricing-matrix"
import { Reveal } from "@/components/marketing/reveal"

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple pricing. No surprises. Start free for up to 10 collaborators, upgrade when your team is ready.",
}

export default function PricingPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <PricingTeaser />

        {/* Compare matrix */}
        <section className="border-y border-border bg-secondary/30 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <Reveal className="text-center">
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Compare plans
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground">
                All plans include unlimited boards, real-time multiplayer, mobile + desktop apps, and zero data lock-in.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-12">
              <PricingMatrix />
            </Reveal>
          </div>
        </section>

        <Faq />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  )
}
