"use client"

import * as React from "react"
import Link from "next/link"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react"
import { ArrowRight, Play, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BoardDemo } from "./board-demo"
import { AnimatedText } from "./animated-text"
import { GradientMesh } from "./gradient-mesh"
import { Magnetic } from "./magnetic"

export function Hero() {
  const reduce = useReducedMotion()
  const ref = React.useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const scale = useTransform(scrollYProgress, [0, 0.3, 1], [0.96, 1, 0.98])
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40])
  const rotate = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 1.2, reduce ? 0 : -1.2])

  return (
    <section className="relative isolate overflow-hidden">
      {/* Layered backgrounds */}
      <GradientMesh className="-z-10" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-dotted mask-radial-fade opacity-50"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[640px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,color-mix(in_oklab,var(--primary)_18%,transparent),transparent_70%)]"
      />

      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pb-12 pt-14 text-center sm:pb-16 sm:pt-16 lg:px-8 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <Link
            href="/changelog"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-[12px] backdrop-blur transition-colors hover:border-foreground/20"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary">
              <Sparkles className="h-3 w-3" />
              New
            </span>
            <span className="text-muted-foreground">
              Stacka 2.0 — AI Copilot, Timeline & Automations
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <h1 className="mt-6 max-w-4xl text-balance text-[2rem] font-semibold leading-[1.05] tracking-tight text-foreground xs:text-[2.5rem] sm:text-6xl md:text-7xl">
          <AnimatedText>The kanban your team </AnimatedText>
          <AnimatedText delay={0.35}>
            <span className="font-serif italic font-normal text-primary">
              actually
            </span>
            {" "}wants to open.
          </AnimatedText>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          className="mt-5 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg md:text-xl"
        >
          Boards, timelines, and automations that feel instant. Stacka turns
          chaotic project management into a quiet, collaborative flow — built for
          product, design, and engineering teams.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Magnetic>
            <Button
              asChild
              size="lg"
              className="group rounded-full bg-foreground text-background shadow-soft hover:bg-foreground/90"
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
            className="rounded-full border-border bg-card/70 backdrop-blur"
          >
            <Link href="#demo">
              <Play className="mr-1 h-4 w-4" />
              Watch the 90-sec tour
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground"
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-emerald-500" />
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
            </span>
            Free for up to 10 collaborators
          </span>
          <span className="hidden sm:inline">·</span>
          <span>No credit card required</span>
          <span className="hidden sm:inline">·</span>
          <span>SOC 2 Type II</span>
        </motion.div>
      </div>

      {/* Floating board with scroll-linked transforms */}
      <div
        id="demo"
        ref={ref}
        className="relative mx-auto max-w-6xl px-4 pb-24 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
          style={reduce ? undefined : { scale, y, rotate }}
          className="will-change-transform"
        >
          <BoardDemo />
        </motion.div>

        {/* glow under board */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="pointer-events-none absolute inset-x-12 -bottom-6 -z-10 h-24 rounded-full bg-primary/30 blur-3xl"
        />
      </div>
    </section>
  )
}
