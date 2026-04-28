import { AnnouncementBar } from "@/components/site/announcement-bar"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { Hero } from "@/components/marketing/hero"
import { LogoCloud } from "@/components/marketing/logo-cloud"
import { FeaturesBento } from "@/components/marketing/features-bento"
import { WorkflowSection } from "@/components/marketing/workflow"
import { Integrations } from "@/components/marketing/integrations"
import { Testimonials } from "@/components/marketing/testimonials"
import { PricingTeaser } from "@/components/marketing/pricing-teaser"
import { Faq } from "@/components/marketing/faq"
import { CtaSection } from "@/components/marketing/cta"

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Hero />
        <LogoCloud />
        <FeaturesBento />
        <WorkflowSection />
        <Integrations />
        <Testimonials />
        <PricingTeaser />
        <Faq />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  )
}
