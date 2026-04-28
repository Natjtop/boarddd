"use client"

import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

/**
 * GradientMesh — soft animated background orbs.
 * Pure decoration — sits behind content with -z-10.
 */
export function GradientMesh({
  className,
  variant = "light",
}: {
  className?: string
  variant?: "light" | "dark"
}) {
  const reduce = useReducedMotion()
  const orb = (
    extra: string,
    duration: number,
    initial: { x: string | number; y: string | number },
    keyframes: { x: (string | number)[]; y: (string | number)[] },
  ) => (
    <motion.div
      aria-hidden
      className={cn(
        "absolute rounded-full blur-3xl",
        variant === "light" ? "opacity-50" : "opacity-60",
        extra,
      )}
      initial={initial}
      animate={reduce ? undefined : keyframes}
      transition={
        reduce
          ? undefined
          : { duration, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }
      }
    />
  )

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {orb(
        "h-[40rem] w-[40rem] -left-40 -top-40 bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--primary)_40%,transparent),transparent_70%)]",
        18,
        { x: 0, y: 0 },
        { x: ["0%", "8%", "0%"], y: ["0%", "6%", "0%"] },
      )}
      {orb(
        "h-[36rem] w-[36rem] -right-32 top-10 bg-[radial-gradient(circle_at_center,color-mix(in_oklab,oklch(0.62_0.12_260)_30%,transparent),transparent_70%)]",
        22,
        { x: 0, y: 0 },
        { x: ["0%", "-6%", "0%"], y: ["0%", "8%", "0%"] },
      )}
      {orb(
        "h-[32rem] w-[32rem] left-1/3 -bottom-40 bg-[radial-gradient(circle_at_center,color-mix(in_oklab,oklch(0.78_0.16_90)_30%,transparent),transparent_70%)]",
        26,
        { x: 0, y: 0 },
        { x: ["0%", "4%", "0%"], y: ["0%", "-6%", "0%"] },
      )}
    </div>
  )
}
