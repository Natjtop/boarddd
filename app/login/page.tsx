"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AuthShell } from "@/components/auth/auth-shell"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = React.useState(false)
  const [provider, setProvider] = React.useState<"google" | "sso" | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    // Simulated auth — replace with real API call in production
    await new Promise((r) => setTimeout(r, 600))
    router.push("/app")
  }

  const handleProvider = async (p: "google" | "sso") => {
    setProvider(p)
    await new Promise((r) => setTimeout(r, 500))
    router.push("/app")
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to your Stacka workspace."
      footer={
        <>
          New to Stacka?{" "}
          <Link href="/signup" className="font-medium text-foreground hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form className="space-y-4" aria-label="Log in form" onSubmit={handleSubmit}>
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
            onClick={() => handleProvider("sso")}
          >
            {provider === "sso" ? <Spinner className="mr-1 h-3.5 w-3.5" /> : null}
            Continue with SSO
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
            <FieldLabel htmlFor="email">Work email</FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              defaultValue="you@stacka.app"
              placeholder="you@company.com"
              required
            />
          </Field>
          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Link
                href="#"
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Forgot?
              </Link>
            </div>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              defaultValue="demo-password"
              required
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
              Signing in…
            </>
          ) : (
            "Log in"
          )}
        </Button>
        <p className="text-center text-[11px] text-muted-foreground">
          Demo credentials are pre-filled — just press &ldquo;Log in&rdquo;.
        </p>
      </form>
    </AuthShell>
  )
}
