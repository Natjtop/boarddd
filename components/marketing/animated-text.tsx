"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

/**
 * AnimatedText — splits a string into words and reveals them in sequence.
 * Children may include React nodes (e.g. <span> for emphasis) which are
 * animated as single tokens.
 */
export function AnimatedText({
  children,
  className,
  delay = 0,
  stagger = 0.06,
  as: Tag = "span",
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  stagger?: number
  as?: React.ElementType
}) {
  const reduce = useReducedMotion()

  // Walk children, split text nodes by word.
  const tokens: React.ReactNode[] = []
  React.Children.forEach(children, (child, ci) => {
    if (typeof child === "string") {
      const parts = child.split(/(\s+)/)
      parts.forEach((p, i) => {
        if (p.trim() === "") tokens.push(p)
        else tokens.push(<span key={`t-${ci}-${i}`}>{p}</span>)
      })
    } else {
      tokens.push(<span key={`n-${ci}`}>{child}</span>)
    }
  })

  if (reduce) {
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <Tag className={cn("inline", className)}>
      {tokens.map((node, i) =>
        typeof node === "string" ? (
          <React.Fragment key={`sp-${i}`}>{node}</React.Fragment>
        ) : (
          <motion.span
            key={`w-${i}`}
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.55,
              delay: delay + i * stagger,
              ease: [0.2, 0.7, 0.2, 1],
            }}
            className="inline-block will-change-transform"
          >
            {node}
          </motion.span>
        ),
      )}
    </Tag>
  )
}
