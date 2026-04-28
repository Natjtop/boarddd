"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { Logo } from "@/components/site/logo"
import { cn } from "@/lib/utils"

type AuthShellProps = {
  title: string
  subtitle: string
  footer: React.ReactNode
  children: React.ReactNode
  side?: React.ReactNode
}

const ease = [0.21, 0.47, 0.32, 0.98] as const

export function AuthShell({ title, subtitle, footer, children, side }: AuthShellProps) {
  return (
    <div className="min-h-svh bg-background">
      <div className="grid min-h-svh lg:grid-cols-2">
        {/* Form pane */}
        <div className="flex flex-col px-6 py-8 sm:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="flex items-center justify-between"
          >
            <Logo />
            <Link
              href="/"
              className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="transition-transform group-hover:-translate-x-0.5">←</span>
              <span>Back to site</span>
            </Link>
          </motion.div>

          <div className="flex flex-1 items-center justify-center py-10">
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
              }}
              className="w-full max-w-sm"
            >
              <motion.h1
                variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.6, ease }}
                className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                {title}
              </motion.h1>
              <motion.p
                variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.6, ease }}
                className="mt-2 text-sm text-muted-foreground"
              >
                {subtitle}
              </motion.p>
              <motion.div
                variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.6, ease }}
                className="mt-8"
              >
                {children}
              </motion.div>
              <motion.div
                variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.6, ease }}
                className="mt-8 text-sm text-muted-foreground"
              >
                {footer}
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Visual pane */}
        <aside
          className={cn(
            "relative isolate hidden overflow-hidden bg-surface-dark text-surface-dark-foreground lg:block",
          )}
        >
          <div className="absolute inset-0 bg-grid opacity-[0.07]" aria-hidden />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease }}
            className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_50%_50%_at_50%_0%,color-mix(in_oklab,var(--primary)_30%,transparent),transparent_70%)]"
            aria-hidden
          />
          {/* slow drifting orb */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{
              opacity: 0.5,
              x: [0, 40, -20, 0],
              y: [0, -30, 20, 0],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-32 -right-20 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--primary)_45%,transparent),transparent_70%)] blur-2xl"
          />
          <div className="relative flex h-full flex-col justify-between p-12">
            {side ?? (
              <>
                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
                  }}
                  className="space-y-6"
                >
                  <motion.span
                    variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.6, ease }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70 backdrop-blur"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Stacka 2.0
                  </motion.span>
                  <motion.p
                    variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.7, ease }}
                    className="font-serif text-4xl font-normal leading-tight text-white"
                  >
                    &ldquo;We replaced three tools with Stacka. Standups dropped from
                    25 min to 7 min — and we ship twice as often.&rdquo;
                  </motion.p>
                  <motion.div
                    variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.6, ease }}
                    className="flex items-center gap-3"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-amber-200 text-xs font-semibold text-amber-900">
                      MR
                    </span>
                    <div className="leading-tight">
                      <p className="text-sm font-semibold text-white">Maya Rao</p>
                      <p className="text-xs text-white/60">Head of Product, Northwind</p>
                    </div>
                  </motion.div>
                </motion.div>
                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.08, delayChildren: 0.6 } },
                  }}
                  className="grid grid-cols-3 gap-3 text-xs"
                >
                  {[
                    { v: "12k+", l: "Active teams" },
                    { v: "60ms", l: "Median sync" },
                    { v: "99.99%", l: "Uptime SLA" },
                  ].map((s) => (
                    <motion.div
                      key={s.l}
                      variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                      transition={{ duration: 0.5, ease }}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur"
                    >
                      <p className="text-2xl font-semibold tracking-tight text-white">
                        {s.v}
                      </p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-white/60">
                        {s.l}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
