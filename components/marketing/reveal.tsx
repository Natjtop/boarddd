"use client"

import * as React from "react"
import { motion, useReducedMotion, type Variants } from "motion/react"
import { cn } from "@/lib/utils"

type RevealProps = {
  as?: keyof React.JSX.IntrinsicElements
  children: React.ReactNode
  delay?: number
  y?: number
  once?: boolean
  className?: string
}

/**
 * Reveal — drop-in entrance animation. Respects reduced motion.
 */
export function Reveal({
  as = "div",
  children,
  delay = 0,
  y = 18,
  once = true,
  className,
}: RevealProps) {
  const reduce = useReducedMotion()
  const Tag = motion[as as "div"] ?? motion.div

  if (reduce) {
    const Plain = as as keyof React.JSX.IntrinsicElements
    return React.createElement(Plain, { className }, children)
  }

  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
      className={cn(className)}
    >
      {children}
    </Tag>
  )
}

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] } },
}

/**
 * StaggerGroup — wrap children with staggered reveal.
 * Use Reveal.Item for each child, or pass plain children.
 */
export function StaggerGroup({
  children,
  className,
  once = true,
}: {
  children: React.ReactNode
  className?: string
  once?: boolean
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div variants={item} className={className}>
      {children}
    </motion.div>
  )
}
