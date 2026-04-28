"use client"

import { motion } from "motion/react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { SectionHeading } from "./section-heading"

const faqs = [
  {
    q: "Can I migrate from Trello, Asana, or Jira?",
    a: "Yes — one-click importers preserve cards, comments, attachments, and timestamps. Most teams move 10k+ cards in under five minutes. Reverse export is one click too — no lock-in.",
  },
  {
    q: "How does pricing work for guests and viewers?",
    a: "Guests and read-only viewers are free, forever. You only pay for collaborators who edit boards. No surprise bills when you invite a client or stakeholder.",
  },
  {
    q: "Is Stacka really real-time?",
    a: "Sub-60ms median latency for boards, comments, and cursor positions — globally. We use a CRDT-based engine on the same edge network that powers our product UI.",
  },
  {
    q: "What does the AI Copilot do — and is my data safe?",
    a: "Copilot summarizes boards, drafts cards, generates standups, and answers natural-language questions across your workspace. Data never trains external models, and you can disable AI workspace-wide.",
  },
  {
    q: "Do you support enterprise SSO and compliance?",
    a: "SAML SSO, SCIM, custom roles, audit log streaming, region pinning (US / EU), SOC 2 Type II, GDPR, ISO 27001, HIPAA-ready BAA. Talk to sales for custom terms.",
  },
  {
    q: "Can we self-host Stacka?",
    a: "Self-hosted deployments are available on Enterprise. Run Stacka in your own VPC on AWS, GCP, or Azure with our Kubernetes operator.",
  },
]

export function Faq() {
  return (
    <section className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Quick answers to common questions"
          description="Can't find what you're looking for? Reach our team — we usually reply within an hour."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <Accordion type="single" collapsible className="mt-10 w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-border"
              >
                <AccordionTrigger className="py-5 text-left text-base font-medium text-foreground hover:no-underline data-[state=open]:text-primary">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
