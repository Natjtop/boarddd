"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Check } from "lucide-react"
import { AuthShell } from "@/components/auth/auth-shell"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"

const perks = [
  "Free for up to 10 collaborators",
  "Unlimited boards & cards",
  "AI Copilot — 20 actions on us",
  "All integrations included",
]

export default function SignupPage() {
  const router = useRouter()
  const [loading, setLoading] = React.useState(false)
  const [provider, setProvider] = React.useState<"google" | "github" | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 700))
    router.push("/app")
  }

  const handleProvider = async (p: "google" | "github") => {
    setProvider(p)
    await new Promise((r) => setTimeout(r, 500))
    router.push("/app")
  }

  return (
    <AuthShell
      title="Start your workspace"
      subtitle="Free forever for tiny teams. No credit card required."
      side={
        <div className="space-y-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            What you get
          </span>
          <h2 className="font-serif text-4xl font-normal leading-tight text-white">
            The kanban your team{" "}
            <span className="text-primary italic">actually</span> wants to open.
          </h2>
          <ul className="space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-start gap-3 text-white/85">
                <span className="mt-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <Check className="h-3 w-3" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      }
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-foreground hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form className="space-y-4" aria-label="Sign up form" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Button
            variant="outline"
            className="rounded-lg"
            type="button"
            disabled={loading || provider !== null}
            onClick={() => handleProvider("google")}
          >
            {provider === "google" ? <Spinner className="mr-1 h-3.5 w-3.5" /> : null}
            Continue with Google
          </Button>
          <Button
            variant="outline"
            className="rounded-lg"
            type="button"
            disabled={loading || provider !== null}
            onClick={() => handleProvider("github")}
          >
            {provider === "github" ? <Spinner className="mr-1 h-3.5 w-3.5" /> : null}
            Continue with GitHub
          </Button>
        </div>

        <div className="relative my-2 flex items-center">
          <Separator className="flex-1" />
          <span className="px-3 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            or
          </span>
          <Separator className="flex-1" />
        </div>

        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="name">Full name</FieldLabel>
            <Input id="name" name="name" autoComplete="name" required placeholder="Maya Rao" />
          </Field>
          <Field>
            <FieldLabel htmlFor="email">Work email</FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
            />
          </Field>
        </FieldGroup>

        <Button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-foreground text-background hover:bg-foreground/90"
        >
          {loading ? (
            <>
              <Spinner className="mr-1.5 h-3.5 w-3.5" />
              Creating workspace…
            </>
          ) : (
            "Create workspace"
          )}
        </Button>

        <p className="text-center text-[11px] text-muted-foreground">
          By creating an account, you agree to our{" "}
          <Link href="#" className="underline">
            Terms
          </Link>{" "}
          &{" "}
          <Link href="#" className="underline">
            Privacy Policy
          </Link>
          .
        </p>
      </form>
    </AuthShell>
  )
}
