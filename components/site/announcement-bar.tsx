"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { ArrowRight, Sparkles } from "lucide-react"

export function AnnouncementBar() {
  return (
    <div
      data-announcement-bar
      className="relative isolate overflow-hidden border-b border-border/60 bg-foreground text-background"
    >
      {/* Slow shimmer */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -inset-x-1/2 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        animate={{ x: ["-30%", "130%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-3 py-2 text-center text-[12px] sm:gap-x-3 sm:px-4 sm:py-2.5 sm:text-[13px]">
        <span className="inline-flex items-center gap-1 rounded-full bg-background/10 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-background/80 sm:gap-1.5 sm:px-2 sm:text-[11px]">
          <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden />
          New
        </span>
        <span className="text-background/85">
          <span className="font-medium text-background">Stacka 2.0</span>
          <span className="hidden sm:inline">
            {" "}— automations, timeline view, and an AI copilot for every board.
          </span>
        </span>
        <Link
          href="/changelog"
          className="group inline-flex items-center gap-1 whitespace-nowrap font-medium text-background hover:text-primary"
        >
          <span className="sm:hidden">Read more</span>
          <span className="hidden sm:inline">Read the launch</span>
          <ArrowRight
            className="h-3 w-3 transition-transform group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5"
            aria-hidden
          />
        </Link>
      </div>
    </div>
  )
}
