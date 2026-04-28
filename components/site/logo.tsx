"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/site"

type LogoProps = {
  className?: string
  showWordmark?: boolean
  href?: string
  size?: number
}

export function Logo({ className, showWordmark = true, href = "/", size = 28 }: LogoProps) {
  const reduce = useReducedMotion()
  const content = (
    <motion.span
      whileHover={reduce ? undefined : "hover"}
      className={cn("group/logo inline-flex items-center gap-2", className)}
    >
      <span
        aria-hidden
        className="relative inline-flex items-center justify-center overflow-hidden rounded-md bg-foreground text-background"
        style={{ width: size, height: size }}
      >
        {/* Stacked kanban cards mark — animated columns */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[57%] w-[57%]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.rect
            x="3"
            y="3"
            width="7"
            height="13"
            rx="1.6"
            fill="currentColor"
            variants={{ hover: { y: -1 } }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          />
          <motion.rect
            x="13"
            y="3"
            width="7"
            height="9"
            rx="1.6"
            fill="currentColor"
            opacity="0.55"
            variants={{ hover: { y: -2 } }}
            transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.04 }}
          />
          <motion.rect
            x="13"
            y="14"
            width="7"
            height="7"
            rx="1.6"
            fill="currentColor"
            opacity="0.85"
            variants={{ hover: { y: 1 } }}
            transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.08 }}
          />
        </svg>
      </span>
      {showWordmark && (
        <span className="text-[15px] font-semibold tracking-tight text-foreground">
          {siteConfig.name}
        </span>
      )}
    </motion.span>
  )

  if (!href) return content
  return (
    <Link href={href} aria-label={`${siteConfig.name} home`} className="inline-flex">
      {content}
    </Link>
  )
}
