"use client"

import * as React from "react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import {
  CheckCircle2,
  Circle,
  Clock3,
  Flag,
  Search,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Card = {
  id: string
  title: string
  tag: { label: string; tone: "amber" | "blue" | "violet" | "green" | "rose" | "slate" }
  assignees: { initials: string; tone: string }[]
  meta?: { kind: "due" | "comments" | "checklist"; value: string }
  priority?: "low" | "med" | "high"
}

type ColumnKey = "backlog" | "doing" | "review" | "done"

const columns: { key: ColumnKey; title: string; tone: string; icon: React.ReactNode }[] = [
  { key: "backlog", title: "Backlog", tone: "text-muted-foreground", icon: <Circle className="h-3.5 w-3.5" /> },
  { key: "doing", title: "In progress", tone: "text-primary", icon: <Clock3 className="h-3.5 w-3.5" /> },
  { key: "review", title: "In review", tone: "text-violet-500", icon: <Flag className="h-3.5 w-3.5" /> },
  { key: "done", title: "Shipped", tone: "text-emerald-500", icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
]

const initialBoard: Record<ColumnKey, Card[]> = {
  backlog: [
    {
      id: "c1",
      title: "Onboarding flow — empty states",
      tag: { label: "Design", tone: "violet" },
      assignees: [
        { initials: "MR", tone: "bg-amber-200 text-amber-900" },
        { initials: "KS", tone: "bg-emerald-200 text-emerald-900" },
      ],
      meta: { kind: "checklist", value: "2 / 6" },
    },
    {
      id: "c2",
      title: "Refactor billing webhooks",
      tag: { label: "Backend", tone: "blue" },
      assignees: [{ initials: "DL", tone: "bg-rose-200 text-rose-900" }],
      priority: "high",
    },
  ],
  doing: [
    {
      id: "c3",
      title: "AI copilot — board summaries",
      tag: { label: "AI", tone: "amber" },
      assignees: [
        { initials: "AN", tone: "bg-violet-200 text-violet-900" },
        { initials: "TY", tone: "bg-blue-200 text-blue-900" },
        { initials: "EM", tone: "bg-amber-200 text-amber-900" },
      ],
      meta: { kind: "due", value: "Aug 14" },
      priority: "high",
    },
    {
      id: "c4",
      title: "Timeline view drag handles",
      tag: { label: "Frontend", tone: "green" },
      assignees: [{ initials: "JV", tone: "bg-blue-200 text-blue-900" }],
      meta: { kind: "comments", value: "4" },
    },
  ],
  review: [
    {
      id: "c5",
      title: "Slack 2-way sync",
      tag: { label: "Integrations", tone: "rose" },
      assignees: [
        { initials: "PR", tone: "bg-emerald-200 text-emerald-900" },
        { initials: "OS", tone: "bg-rose-200 text-rose-900" },
      ],
      meta: { kind: "due", value: "Today" },
      priority: "med",
    },
  ],
  done: [
    {
      id: "c6",
      title: "Public API rate limits",
      tag: { label: "Platform", tone: "slate" },
      assignees: [{ initials: "BT", tone: "bg-blue-200 text-blue-900" }],
    },
  ],
}

const tagToneMap: Record<Card["tag"]["tone"], string> = {
  amber: "bg-amber-100 text-amber-800",
  blue: "bg-blue-100 text-blue-800",
  violet: "bg-violet-100 text-violet-800",
  green: "bg-emerald-100 text-emerald-800",
  rose: "bg-rose-100 text-rose-800",
  slate: "bg-slate-100 text-slate-700",
}

const priorityMap: Record<NonNullable<Card["priority"]>, { label: string; cls: string }> = {
  low: { label: "Low", cls: "bg-slate-100 text-slate-600" },
  med: { label: "Med", cls: "bg-amber-100 text-amber-800" },
  high: { label: "High", cls: "bg-rose-100 text-rose-800" },
}

const sequence: { id: string; from: ColumnKey; to: ColumnKey }[] = [
  { id: "c3", from: "doing", to: "review" },
  { id: "c5", from: "review", to: "done" },
  { id: "c1", from: "backlog", to: "doing" },
]

export function BoardDemo({ className }: { className?: string }) {
  const [board, setBoard] = React.useState(initialBoard)
  const [step, setStep] = React.useState(0)

  React.useEffect(() => {
    const id = setInterval(() => {
      setStep((s) => (s + 1) % (sequence.length + 1))
    }, 2600)
    return () => clearInterval(id)
  }, [])

  React.useEffect(() => {
    if (step === 0) {
      setBoard(initialBoard)
      return
    }
    const action = sequence[step - 1]
    if (!action) return
    setBoard((prev) => {
      const next: Record<ColumnKey, Card[]> = {
        backlog: [...prev.backlog],
        doing: [...prev.doing],
        review: [...prev.review],
        done: [...prev.done],
      }
      const fromList = next[action.from]
      const idx = fromList.findIndex((c) => c.id === action.id)
      if (idx === -1) return prev
      const [card] = fromList.splice(idx, 1)
      next[action.to] = [card, ...next[action.to]]
      return next
    })
  }, [step])

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-2xl border border-border bg-card shadow-stack ring-1 ring-foreground/[0.02]",
        className,
      )}
    >
      {/* App chrome */}
      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-3 py-2.5 sm:px-4">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        </div>
        <div className="ml-2 flex min-w-0 items-center gap-2 text-[12px] text-muted-foreground sm:ml-3">
          <span className="truncate font-medium text-foreground">Stacka</span>
          <span className="hidden sm:inline">/</span>
          <span className="hidden truncate sm:inline">Acme · Product</span>
          <span className="hidden md:inline">/</span>
          <span className="hidden truncate md:inline">Roadmap Q3</span>
        </div>
        <div className="ml-auto hidden items-center gap-1 sm:flex">
          {["Board", "Timeline", "Calendar"].map((v, i) => (
            <span
              key={v}
              className={cn(
                "rounded-md px-2 py-0.5 text-[11px]",
                i === 0
                  ? "bg-background font-medium text-muted-foreground ring-1 ring-border"
                  : "text-muted-foreground",
              )}
            >
              {v}
            </span>
          ))}
        </div>
        <div className="ml-2 hidden items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1 text-[11px] text-muted-foreground md:flex">
          <Search className="h-3 w-3" />
          <span>Search</span>
          <span className="ml-2 rounded bg-muted px-1 font-mono text-[10px]">⌘K</span>
        </div>
      </div>

      {/* Board — horizontal scroll on small viewports */}
      <LayoutGroup>
        <div className="overflow-x-auto no-scrollbar">
          <div className="grid h-[26rem] min-w-[640px] grid-cols-4 gap-3 p-4 sm:gap-4 sm:p-6">
            {columns.map((col) => (
              <div key={col.key} className="flex min-h-0 min-w-0 flex-col">
                <div className="mb-3 flex items-center justify-between">
                  <div className={cn("flex items-center gap-2 text-[12px] font-medium", col.tone)}>
                    {col.icon}
                    <span>{col.title}</span>
                    <motion.span
                      key={board[col.key].length}
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 350, damping: 22 }}
                      className="rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground"
                    >
                      {board[col.key].length}
                    </motion.span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto pr-1">
                  <AnimatePresence initial={false}>
                    {board[col.key].map((card) => (
                      <motion.div
                        key={card.id}
                        layout
                        layoutId={card.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4, scale: 0.98 }}
                        whileHover={{ y: -2 }}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 30,
                          mass: 0.7,
                        }}
                        className="group relative cursor-grab rounded-xl border border-border bg-card p-3 shadow-sm transition-shadow hover:shadow-md"
                      >
                        <div className="flex items-center gap-1.5">
                          <span
                            className={cn(
                              "inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-medium",
                              tagToneMap[card.tag.tone],
                            )}
                          >
                            {card.tag.label}
                          </span>
                          {card.priority && (
                            <span
                              className={cn(
                                "inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-medium",
                                priorityMap[card.priority].cls,
                              )}
                            >
                              {priorityMap[card.priority].label}
                            </span>
                          )}
                        </div>
                        <h4 className="mt-2 text-[13px] font-medium leading-snug text-foreground">
                          {card.title}
                        </h4>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex -space-x-1.5">
                            {card.assignees.map((a, i) => (
                              <span
                                key={i}
                                className={cn(
                                  "inline-flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-semibold ring-2 ring-card",
                                  a.tone,
                                )}
                              >
                                {a.initials}
                              </span>
                            ))}
                          </div>
                          {card.meta && (
                            <span className="text-[10px] text-muted-foreground">
                              {card.meta.kind === "due" && `Due ${card.meta.value}`}
                              {card.meta.kind === "comments" && `${card.meta.value} comments`}
                              {card.meta.kind === "checklist" && `${card.meta.value}`}
                            </span>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {col.key === "doing" && (
                    <button
                      type="button"
                      className="group flex items-center gap-1.5 rounded-xl border border-dashed border-border/80 bg-background/40 px-3 py-2 text-[11px] text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
                    >
                      <Sparkles className="h-3 w-3 text-primary" />
                      <span>Generate with AI</span>
                      <span className="ml-auto inline-flex h-1 w-1 animate-pulse rounded-full bg-primary" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </LayoutGroup>

      {/* Mock live cursors — animate left/top so percentages resolve against the parent box */}
      <motion.div
        aria-hidden
        initial={{ left: "30%", top: "55%" }}
        animate={{ left: ["30%", "55%", "70%", "30%"], top: ["55%", "30%", "60%", "55%"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute z-10 hidden sm:block"
      >
        <div className="flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 3l14 8-6 2-2 6L5 3z"
              fill="var(--primary)"
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span className="rounded-md bg-primary px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground shadow-sm">
            Maya
          </span>
        </div>
      </motion.div>
      <motion.div
        aria-hidden
        initial={{ left: "62%", top: "20%" }}
        animate={{ left: ["62%", "40%", "75%", "62%"], top: ["20%", "65%", "40%", "20%"] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="pointer-events-none absolute z-10 hidden md:block"
      >
        <div className="flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 3l14 8-6 2-2 6L5 3z"
              fill="oklch(0.55 0.13 260)"
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span className="rounded-md bg-[oklch(0.55_0.13_260)] px-1.5 py-0.5 text-[10px] font-medium text-white shadow-sm">
            Jordan
          </span>
        </div>
      </motion.div>
    </div>
  )
}
