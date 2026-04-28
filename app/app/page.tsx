"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "motion/react"
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  KanbanSquare,
  Plus,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react"
import { useApp, timeAgo, dueLabel } from "@/lib/app-store"
import { AvatarStack, MemberAvatar } from "@/components/app/avatar"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"

const ACTIVITY_ICON: Record<string, React.ComponentType<{ className?: string }>> = {
  moved: ArrowRight,
  created: Plus,
  commented: Sparkles,
  completed: CheckCircle2,
  assigned: Zap,
  due: Clock,
}

export default function AppHomePage() {
  const router = useRouter()
  const me = useApp((s) => s.members.find((m) => m.id === "u_you")!)
  const ws = useApp((s) => s.workspaces.find((w) => w.id === s.currentWorkspaceId)!)
  const boards = useApp((s) => s.boards)
  const cards = useApp((s) => s.cards)
  const lists = useApp((s) => s.lists)
  const activities = useApp((s) => s.activities)
  const members = useApp((s) => s.members)
  const createBoard = useApp((s) => s.createBoard)

  const workspaceBoards = React.useMemo(
    () => boards.filter((b) => b.workspaceId === ws.id),
    [boards, ws.id],
  )

  const myCards = React.useMemo(
    () => cards.filter((c) => c.assignees.includes("u_you") && !c.done),
    [cards],
  )

  const dueSoon = React.useMemo(
    () =>
      myCards
        .filter((c) => c.due)
        .sort((a, b) => new Date(a.due!).getTime() - new Date(b.due!).getTime())
        .slice(0, 5),
    [myCards],
  )

  const stats = [
    {
      label: "Active boards",
      value: workspaceBoards.length,
      hint: "in this workspace",
      Icon: KanbanSquare,
    },
    {
      label: "Open cards",
      value: cards.filter((c) => !c.done).length,
      hint: "across all boards",
      Icon: Sparkles,
    },
    {
      label: "Shipped this week",
      value: cards.filter((c) => c.done).length,
      hint: "+18% vs last week",
      Icon: TrendingUp,
    },
    {
      label: "On your plate",
      value: myCards.length,
      hint: "assigned to you",
      Icon: Zap,
    },
  ]

  const handleCreate = () => {
    const b = createBoard("Untitled board")
    router.push(`/app/boards/${b.id}`)
  }

  const greeting = (() => {
    const h = new Date().getHours()
    if (h < 5) return "Working late"
    if (h < 12) return "Good morning"
    if (h < 18) return "Good afternoon"
    return "Good evening"
  })()

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-1"
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
          {ws.name}
        </p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {greeting}, {me.name.split(" ")[0]}
          <span className="font-serif italic font-normal text-muted-foreground">.</span>
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          You have <span className="font-medium text-foreground">{myCards.length} open</span>{" "}
          {myCards.length === 1 ? "card" : "cards"}
          {dueSoon.length > 0 && (
            <>
              {" "}
              and{" "}
              <span className="font-medium text-foreground">{dueSoon.length}</span> with
              upcoming dates
            </>
          )}
          .
        </p>
      </motion.div>

      {/* Stats */}
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => {
          const Icon = s.Icon
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 + i * 0.04 }}
              className="rounded-2xl border border-border/70 bg-card p-4 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    {s.label}
                  </p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                    {s.value}
                  </p>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{s.hint}</p>
            </motion.div>
          )
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Boards */}
        <section className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Your boards
            </h2>
            <Link
              href="/app/boards"
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-primary"
            >
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {workspaceBoards.slice(0, 4).map((b, i) => {
              const boardCards = cards.filter((c) => c.boardId === b.id)
              const done = boardCards.filter((c) => c.done).length
              const total = boardCards.length
              const pct = total ? Math.round((done / total) * 100) : 0
              const boardMembers = members.filter((m) => b.memberIds.includes(m.id))
              return (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: i * 0.04 }}
                >
                  <Link
                    href={`/app/boards/${b.id}`}
                    className="card-lift group relative block overflow-hidden rounded-2xl border border-border/70 bg-card"
                  >
                    <div
                      className="relative h-24 overflow-hidden"
                      style={{ background: b.background }}
                    >
                      {b.starred && (
                        <span className="absolute right-3 top-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-background/80 text-primary shadow-sm backdrop-blur">
                          <Star className="h-3 w-3 fill-primary" />
                        </span>
                      )}
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-background/40 to-transparent"
                      />
                    </div>
                    <div className="p-4">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {b.name}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                        {b.description}
                      </p>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {boardMembers.length > 0 && (
                            <AvatarStack members={boardMembers} max={3} size={20} />
                          )}
                          <span className="text-[11px] text-muted-foreground">
                            Updated {timeAgo(b.updatedAt)}
                          </span>
                        </div>
                        {total > 0 && (
                          <span className="text-[11px] font-medium text-foreground">
                            {pct}%
                          </span>
                        )}
                      </div>

                      {total > 0 && (
                        <div className="mt-2 h-1 overflow-hidden rounded-full bg-secondary">
                          <motion.span
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                            className="block h-full rounded-full bg-primary"
                          />
                        </div>
                      )}
                    </div>
                  </Link>
                </motion.div>
              )
            })}

            <motion.button
              type="button"
              onClick={handleCreate}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="group flex h-full min-h-[180px] items-center justify-center rounded-2xl border border-dashed border-border bg-card/40 text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-foreground"
            >
              <span className="flex flex-col items-center gap-1.5 text-sm font-medium">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Plus className="h-4 w-4" />
                </span>
                Create new board
              </span>
            </motion.button>
          </div>
        </section>

        {/* Right rail */}
        <div className="space-y-6">
          {/* Due soon */}
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Due soon
            </h2>
            <ul className="mt-3 space-y-1">
              {dueSoon.length === 0 && (
                <li className="rounded-xl border border-dashed border-border bg-card/40 px-4 py-6 text-center text-xs text-muted-foreground">
                  Nothing on your plate. Pure flow.
                </li>
              )}
              {dueSoon.map((c) => {
                const due = dueLabel(c.due)
                const list = lists.find((l) => l.id === c.listId)
                return (
                  <li key={c.id}>
                    <Link
                      href={`/app/boards/${c.boardId}?card=${c.id}`}
                      className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-secondary/70"
                    >
                      <span
                        className={cn(
                          "mt-1 inline-flex h-5 items-center gap-1 rounded-md px-1.5 text-[10px] font-medium",
                          due?.tone === "danger" && "bg-destructive/10 text-destructive",
                          due?.tone === "warn" && "bg-amber-500/10 text-amber-600",
                          due?.tone === "neutral" && "bg-secondary text-foreground/80",
                        )}
                      >
                        <Clock className="h-2.5 w-2.5" /> {due?.text}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-foreground">
                          {c.title}
                        </span>
                        <span className="block truncate text-[11px] text-muted-foreground">
                          {list?.title}
                        </span>
                      </span>
                      <ArrowUpRight className="mt-1 h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>

          {/* Activity */}
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Recent activity
            </h2>
            <ul className="mt-3 space-y-3">
              {activities.slice(0, 6).map((a) => {
                const actor = members.find((m) => m.id === a.actorId)
                if (!actor) return null
                const Icon = ACTIVITY_ICON[a.type] ?? Sparkles
                return (
                  <li key={a.id} className="flex gap-3">
                    <div className="relative">
                      <MemberAvatar member={actor} size={28} />
                      <span className="absolute -bottom-1 -right-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-background text-foreground/70 ring-2 ring-background">
                        <Icon className="h-2.5 w-2.5" />
                      </span>
                    </div>
                    <div className="min-w-0 flex-1 leading-snug">
                      <p className="text-sm text-foreground">
                        <span className="font-medium">{actor.name}</span>{" "}
                        <span className="text-muted-foreground">{a.body}</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {timeAgo(a.createdAt)}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
