"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "./magnetic"

export function CtaSection() {
  const reduce = useReducedMotion()
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface-dark px-6 py-16 text-surface-dark-foreground sm:px-12 sm:py-20">
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-[0.06]" />

          {/* Animated mesh gradient */}
          {!reduce && (
            <>
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -left-20 top-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-primary/30 blur-3xl"
                animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-[oklch(0.55_0.13_260)]/30 blur-3xl"
                animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              />
            </>
          )}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
              Your team deserves a kanban that{" "}
              <span className="font-serif italic font-normal text-primary">
                gets out of the way.
              </span>
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-white/70">
              Free for up to 10 collaborators. Unlimited boards. No credit card.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Magnetic>
                <Button
                  asChild
                  size="lg"
                  className="group rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Link href="/signup">
                    Start for free
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
              </Magnetic>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/contact">Talk to sales</Link>
              </Button>
            </div>

            <p className="mt-6 text-xs text-white/50">
              Trusted by 12,000+ teams · 99.99% uptime · SOC 2 Type II
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
