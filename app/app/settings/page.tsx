"use client"

import * as React from "react"
import { motion } from "motion/react"
import {
  Bell,
  Building2,
  CreditCard,
  Globe,
  Lock,
  Sparkles,
  User as UserIcon,
} from "lucide-react"
import { useApp } from "@/lib/app-store"
import { MemberAvatar } from "@/components/app/avatar"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

type Section = "profile" | "workspace" | "notifications" | "billing" | "security" | "ai"

const sections: { key: Section; label: string; icon: typeof UserIcon; desc: string }[] = [
  { key: "profile", label: "Profile", icon: UserIcon, desc: "Your personal details" },
  { key: "workspace", label: "Workspace", icon: Building2, desc: "Name, logo, domain" },
  { key: "notifications", label: "Notifications", icon: Bell, desc: "Email & in-app" },
  { key: "billing", label: "Billing", icon: CreditCard, desc: "Plan & invoices" },
  { key: "security", label: "Security", icon: Lock, desc: "SSO, sessions, audit" },
  { key: "ai", label: "AI Copilot", icon: Sparkles, desc: "Limits & data" },
]

export default function SettingsPage() {
  const me = useApp((s) => s.members.find((m) => m.id === "u_you")!)
  const ws = useApp((s) => s.workspaces.find((w) => w.id === s.currentWorkspaceId)!)
  const [section, setSection] = React.useState<Section>("profile")

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 lg:px-8">
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
          {ws.name}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Settings
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your profile, workspace, and security.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <ul className="grid gap-0.5">
            {sections.map((s) => {
              const Icon = s.icon
              const active = section === s.key
              return (
                <li key={s.key} className="relative">
                  {active && (
                    <motion.span
                      layoutId="settings-side-pill"
                      className="absolute inset-0 -z-10 rounded-xl bg-background shadow-sm ring-1 ring-border/70"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => setSection(s.key)}
                    className={cn(
                      "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                      active
                        ? "text-foreground"
                        : "text-foreground/70 hover:bg-secondary/60 hover:text-foreground",
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        active ? "text-primary" : "text-muted-foreground",
                      )}
                    />
                    <span className="flex-1 text-sm font-medium">{s.label}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </aside>

        {/* Content */}
        <div className="lg:col-span-9">
          {section === "profile" && (
            <Card title="Your profile" description="This is how teammates see you across Stacka.">
              <div className="flex items-center gap-4">
                <MemberAvatar member={me} size={64} />
                <div>
                  <Button variant="outline" size="sm" className="rounded-lg">
                    Upload photo
                  </Button>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    PNG or JPG, up to 4 MB.
                  </p>
                </div>
              </div>
              <FieldGroup className="mt-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="name">Full name</FieldLabel>
                    <Input id="name" defaultValue={me.name} />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="handle">Handle</FieldLabel>
                    <Input id="handle" defaultValue={me.handle} />
                  </Field>
                </div>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input id="email" type="email" defaultValue={me.email} />
                </Field>
              </FieldGroup>
              <SaveBar />
            </Card>
          )}

          {section === "workspace" && (
            <Card
              title="Workspace"
              description="Identity for your team's home in Stacka."
            >
              <FieldGroup>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="ws-name">Workspace name</FieldLabel>
                    <Input id="ws-name" defaultValue={ws.name} />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="ws-slug">URL slug</FieldLabel>
                    <Input id="ws-slug" defaultValue={ws.slug} />
                  </Field>
                </div>
                <Field>
                  <FieldLabel htmlFor="ws-domain">Verified domain</FieldLabel>
                  <Input id="ws-domain" placeholder="northwind.com" defaultValue="northwind.com" />
                </Field>
              </FieldGroup>
              <ToggleRow
                title="Allow domain auto-join"
                description="Anyone with a verified email at your domain can join."
                defaultChecked
              />
              <SaveBar />
            </Card>
          )}

          {section === "notifications" && (
            <Card
              title="Notifications"
              description="Pick what you want to know about — and where."
            >
              <ToggleRow
                title="Mentions"
                description="Email me when someone @-mentions me."
                defaultChecked
              />
              <ToggleRow
                title="Card assignments"
                description="Notify me when a card is assigned to me."
                defaultChecked
              />
              <ToggleRow
                title="Due date reminders"
                description="Daily summary of cards due in the next 48h."
                defaultChecked
              />
              <ToggleRow
                title="Weekly digest"
                description="A calm Monday morning recap of your workspace."
              />
              <ToggleRow
                title="Marketing updates"
                description="Tips, launch notes, and product news."
              />
              <SaveBar />
            </Card>
          )}

          {section === "billing" && (
            <Card title="Billing" description="Manage your Stacka subscription.">
              <div className="rounded-xl border border-border bg-secondary/30 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">
                      Current plan
                    </p>
                    <p className="mt-1 text-xl font-semibold text-foreground">
                      {ws.plan}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Renews Aug 12, 2026 · 12 seats
                    </p>
                  </div>
                  <Button className="rounded-lg bg-foreground text-background hover:bg-foreground/90">
                    Manage plan
                  </Button>
                </div>
              </div>
              <div className="mt-4 rounded-xl border border-border p-4">
                <p className="text-sm font-semibold text-foreground">Payment method</p>
                <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <CreditCard className="h-3.5 w-3.5" />
                  Visa ending in 4242 — exp 09/29
                </p>
              </div>
            </Card>
          )}

          {section === "security" && (
            <Card title="Security" description="Lock things down, sleep better.">
              <ToggleRow
                title="Two-factor authentication"
                description="Require 2FA for all members."
                defaultChecked
              />
              <ToggleRow
                title="Single sign-on (SAML)"
                description="Enforce SSO via Okta, Google, or Azure AD."
              />
              <ToggleRow
                title="Region pinning"
                description="Pin all data to EU region for residency requirements."
              />
              <ToggleRow
                title="Audit log streaming"
                description="Stream events to Datadog or Splunk."
              />
              <SaveBar />
            </Card>
          )}

          {section === "ai" && (
            <Card
              title="AI Copilot"
              description="Stacka's Copilot lives inside your workspace — you control its access."
            >
              <div className="rounded-xl border border-border bg-secondary/30 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      834 / 10,000 actions used
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Resets on the 12th of every month.
                    </p>
                  </div>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-background">
                  <span className="block h-full w-[8.34%] rounded-full bg-primary" />
                </div>
              </div>
              <ToggleRow
                title="Allow Copilot to read board content"
                description="Required for summaries, drafts, and Q&A."
                defaultChecked
              />
              <ToggleRow
                title="Use my data to improve models"
                description="Off by default — we never train on your private data."
              />
              <ToggleRow
                title="Suggest cards proactively"
                description="Copilot adds gentle suggestions to In Progress lists."
                defaultChecked
              />
              <SaveBar />
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

function Card({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-border/70 bg-card p-6 sm:p-7"
    >
      <header className="mb-6">
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </header>
      {children}
    </motion.section>
  )
}

function ToggleRow({
  title,
  description,
  defaultChecked,
}: {
  title: string
  description: string
  defaultChecked?: boolean
}) {
  const [checked, setChecked] = React.useState(!!defaultChecked)
  return (
    <div className="flex items-start justify-between gap-4 border-t border-border/60 py-4 first:border-t-0">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={setChecked} />
    </div>
  )
}

function SaveBar() {
  return (
    <div className="mt-6 flex items-center justify-end gap-2 border-t border-border/60 pt-4">
      <Button variant="outline" size="sm" className="rounded-lg">
        <Globe className="mr-1 h-3.5 w-3.5" /> Preview
      </Button>
      <Button
        size="sm"
        className="rounded-lg bg-foreground text-background hover:bg-foreground/90"
      >
        Save changes
      </Button>
    </div>
  )
}
