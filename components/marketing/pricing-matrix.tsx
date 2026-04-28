"use client"

import { Fragment } from "react"
import { motion } from "motion/react"
import { Check, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

const tiers = ["Free", "Team", "Enterprise"] as const

const matrix: {
  group: string
  rows: { feature: string; values: (boolean | string)[] }[]
}[] = [
  {
    group: "Core",
    rows: [
      { feature: "Boards & cards", values: ["Unlimited", "Unlimited", "Unlimited"] },
      { feature: "Collaborators", values: ["10", "Unlimited", "Unlimited"] },
      { feature: "Guests & viewers", values: ["Free", "Free", "Free"] },
      { feature: "File storage", values: ["2 GB", "100 GB / user", "Unlimited"] },
    ],
  },
  {
    group: "Views & planning",
    rows: [
      { feature: "Board view", values: [true, true, true] },
      { feature: "Timeline & dependencies", values: [false, true, true] },
      { feature: "Calendar & table", values: [true, true, true] },
      { feature: "Saved views", values: ["3", "Unlimited", "Unlimited"] },
    ],
  },
  {
    group: "Automations & AI",
    rows: [
      { feature: "Automation runs / mo", values: ["100", "10,000", "Unlimited"] },
      { feature: "AI Copilot actions", values: ["20", "1,000 / user", "Unlimited"] },
      { feature: "Custom rules", values: [false, true, true] },
      { feature: "Webhooks & API", values: [true, true, true] },
    ],
  },
  {
    group: "Security & admin",
    rows: [
      { feature: "SAML SSO & SCIM", values: [false, true, true] },
      { feature: "Audit log", values: [false, "30 days", "Custom retention"] },
      { feature: "Region pinning (US/EU)", values: [false, false, true] },
      { feature: "99.99% uptime SLA", values: [false, false, true] },
      { feature: "Dedicated CSM", values: [false, false, true] },
    ],
  },
]

export function PricingMatrix() {
  return (
    <div className="-mx-4 overflow-x-auto rounded-none border-y border-border bg-card shadow-sm sm:mx-0 sm:rounded-2xl sm:border">
      <table className="min-w-[680px] divide-y divide-border text-sm sm:min-w-full">
        <thead>
          <tr className="bg-muted/50">
            <th className="px-4 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:px-6 sm:text-xs">
              Feature
            </th>
            {tiers.map((t, i) => (
              <th
                key={t}
                className={cn(
                  "px-4 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.14em] sm:px-6 sm:text-xs",
                  i === 1 ? "text-primary" : "text-foreground",
                )}
              >
                {t}
                {i === 1 && (
                  <span className="ml-1.5 hidden rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary md:inline">
                    Popular
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {matrix.map((group, gi) => (
            <Fragment key={group.group}>
              <tr className="bg-secondary/40">
                <td
                  colSpan={4}
                  className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary sm:px-6 sm:text-xs"
                >
                  {group.group}
                </td>
              </tr>
              {group.rows.map((row, ri) => (
                <motion.tr
                  key={row.feature}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.45,
                    delay: gi * 0.04 + ri * 0.02,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  className="transition-colors hover:bg-muted/30"
                >
                  <td className="px-4 py-4 text-foreground sm:px-6">{row.feature}</td>
                  {row.values.map((v, i) => (
                    <td
                      key={i}
                      className={cn(
                        "px-4 py-4 text-center sm:px-6",
                        i === 1 && "bg-primary/[0.04]",
                        typeof v === "string" ? "text-foreground" : "text-foreground/80",
                      )}
                    >
                      {typeof v === "boolean" ? (
                        v ? (
                          <Check className="mx-auto h-4 w-4 text-primary" />
                        ) : (
                          <Minus className="mx-auto h-4 w-4 text-muted-foreground/40" />
                        )
                      ) : (
                        v
                      )}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  )
}
