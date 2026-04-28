import type { Metadata } from "next"
import { Building2, Headphones, MessageSquare } from "lucide-react"
import { AnnouncementBar } from "@/components/site/announcement-bar"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { Reveal, StaggerGroup, StaggerItem } from "@/components/marketing/reveal"
import { GradientMesh } from "@/components/marketing/gradient-mesh"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to our sales team or get product help. We usually reply within an hour.",
}

const channels = [
  {
    icon: Building2,
    title: "Sales",
    desc: "For teams of 50+ — pricing, security review, custom contracts.",
    cta: { label: "Book a call", href: "#" },
  },
  {
    icon: Headphones,
    title: "Support",
    desc: "Already a customer? Our team responds in <1 hour, 24/5.",
    cta: { label: "Open ticket", href: "#" },
  },
  {
    icon: MessageSquare,
    title: "Press & partnerships",
    desc: "Brand assets, partnerships, podcast invites — we're listening.",
    cta: { label: "press@stacka.app", href: "mailto:press@stacka.app" },
  },
]

export default function ContactPage() {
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
                Contact
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
                Talk to a{" "}
                <span className="font-serif italic font-normal text-primary">
                  human
                </span>
                , not a bot.
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Most replies under an hour. Real engineers, real PMs — same team
                that builds Stacka.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-12 lg:px-8">
            {/* Channels */}
            <StaggerGroup className="space-y-3 lg:col-span-5">
              {channels.map((c) => {
                const Icon = c.icon
                return (
                  <StaggerItem key={c.title}>
                    <div className="card-lift glow-on-hover rounded-2xl border border-border bg-card p-6">
                      <div className="flex items-start gap-4">
                        <div className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-muted text-foreground">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-foreground">
                            {c.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                            {c.desc}
                          </p>
                          <a
                            href={c.cta.href}
                            className="mt-3 inline-flex text-sm font-medium text-primary hover:underline"
                          >
                            {c.cta.label}
                          </a>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                )
              })}
            </StaggerGroup>

            {/* Form */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <form
                className="rounded-2xl border border-border bg-card p-7 shadow-soft"
                aria-label="Contact form"
              >
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  Send us a message
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Tell us a bit about your team — we&apos;ll route this to the
                  right person.
                </p>

                <FieldGroup className="mt-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel htmlFor="firstName">First name</FieldLabel>
                      <Input id="firstName" name="firstName" placeholder="Maya" required />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="lastName">Last name</FieldLabel>
                      <Input id="lastName" name="lastName" placeholder="Rao" required />
                    </Field>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel htmlFor="email">Work email</FieldLabel>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="maya@northwind.com"
                        required
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="company">Company</FieldLabel>
                      <Input id="company" name="company" placeholder="Northwind" />
                    </Field>
                  </div>
                  <Field>
                    <FieldLabel htmlFor="size">Team size</FieldLabel>
                    <Select name="size">
                      <SelectTrigger id="size" className="w-full">
                        <SelectValue placeholder="Select team size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-10">1–10</SelectItem>
                        <SelectItem value="11-50">11–50</SelectItem>
                        <SelectItem value="51-200">51–200</SelectItem>
                        <SelectItem value="201-1000">201–1,000</SelectItem>
                        <SelectItem value="1000+">1,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="message">How can we help?</FieldLabel>
                    <Textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="We're evaluating Stacka for our 80-person product org…"
                    />
                  </Field>
                </FieldGroup>

                <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                  <p className="text-xs text-muted-foreground">
                    By submitting, you agree to our privacy policy.
                  </p>
                  <Button
                    type="submit"
                    className="rounded-full bg-foreground text-background hover:bg-foreground/90"
                  >
                    Send message
                  </Button>
                </div>
              </form>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
