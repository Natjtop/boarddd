"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "motion/react"
import { Filter, Plus, Search, Star } from "lucide-react"
import { useApp, timeAgo } from "@/lib/app-store"
import { AvatarStack } from "@/components/app/avatar"
import { cn } from "@/lib/utils"

type Tab = "all" | "starred" | "private" | "workspace"

export default function BoardsPage() {
  const router = useRouter()
  const currentWorkspaceId = useApp((s) => s.currentWorkspaceId)
  const boards = useApp((s) => s.boards)
  const cards = useApp((s) => s.cards)
  const members = useApp((s) => s.members)
  const toggleStar = useApp((s) => s.toggleStar)
  const createBoard = useApp((s) => s.createBoard)

  const [q, setQ] = React.useState("")
  const [tab, setTab] = React.useState<Tab>("all")

  const workspaceBoards = React.useMemo(
    () => boards.filter((b) => b.workspaceId === currentWorkspaceId),
    [boards, currentWorkspaceId],
  )

  const filtered = React.useMemo(
    () =>
      workspaceBoards
        .filter((b) => {
          if (tab === "starred") return b.starred
          if (tab === "private") return b.visibility === "private"
          if (tab === "workspace") return b.visibility === "workspace"
          return true
        })
        .filter((b) => (q ? b.name.toLowerCase().includes(q.toLowerCase()) : true)),
    [workspaceBoards, tab, q],
  )

  const counts = {
    all: workspaceBoards.length,
    starred: workspaceBoards.filter((b) => b.starred).length,
    private: workspaceBoards.filter((b) => b.visibility === "private").length,
    workspace: workspaceBoards.filter((b) => b.visibility === "workspace").length,
  }

  const handleCreate = () => {
    const b = createBoard("Untitled board")
    router.push(`/app/boards/${b.id}`)
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
            Workspace
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Boards
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            All your boards in one calm place. Drag to reorder, star to keep on top.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCreate}
          className="inline-flex h-10 items-center gap-1.5 self-start rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" /> New board
        </button>
      </div>

      {/* Tabs + search */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-border/70 bg-secondary/40 p-1">
          {(
            [
              { key: "all", label: "All" },
              { key: "starred", label: "Starred" },
              { key: "workspace", label: "Workspace" },
              { key: "private", label: "Private" },
            ] as { key: Tab; label: string }[]
          ).map((t) => {
            const active = tab === t.key
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={cn(
                  "relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="boards-tab-pill"
                    className="absolute inset-0 -z-10 rounded-lg bg-background shadow-sm ring-1 ring-border/70"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {t.label}
                <span className="rounded-full bg-secondary px-1.5 text-[10px] font-medium text-muted-foreground">
                  {counts[t.key]}
                </span>
              </button>
            )
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search boards"
            className="h-10 w-full rounded-lg border border-border/70 bg-background pl-9 pr-3 text-sm outline-none transition-colors focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/40 px-6 py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Filter className="h-5 w-5" />
          </span>
          <p className="mt-3 text-base font-semibold text-foreground">No boards match</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Try a different search or filter, or create a new board to get started.
          </p>
          <button
            type="button"
            onClick={handleCreate}
            className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg bg-foreground px-3 text-xs font-medium text-background hover:opacity-90"
          >
            <Plus className="h-3.5 w-3.5" /> New board
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((b, i) => {
            const boardCards = cards.filter((c) => c.boardId === b.id)
            const total = boardCards.length
            const done = boardCards.filter((c) => c.done).length
            const pct = total ? Math.round((done / total) * 100) : 0
            const boardMembers = members.filter((m) => b.memberIds.includes(m.id))
            return (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                className="group/board relative"
              >
                <Link
                  href={`/app/boards/${b.id}`}
                  className="card-lift group relative block overflow-hidden rounded-2xl border border-border/70 bg-card"
                >
                  <div
                    className="relative h-28 overflow-hidden"
                    style={{ background: b.background }}
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-background/30 to-transparent"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-background/85 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-foreground/80 backdrop-blur">
                      {b.visibility}
                    </span>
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
                        {boardMembers.length > 0 ? (
                          <AvatarStack members={boardMembers} max={3} size={20} />
                        ) : (
                          <span className="text-[11px] text-muted-foreground">
                            No members
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-muted-foreground">
                        {timeAgo(b.updatedAt)}
                      </span>
                    </div>
                    {total > 0 && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                          <span>
                            {done}/{total} done
                          </span>
                          <span className="font-medium text-foreground">{pct}%</span>
                        </div>
                        <div className="mt-1 h-1 overflow-hidden rounded-full bg-secondary">
                          <motion.span
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{
                              duration: 0.8,
                              ease: [0.22, 1, 0.36, 1],
                              delay: 0.15,
                            }}
                            className="block h-full rounded-full bg-primary"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </Link>
                <button
                  type="button"
                  aria-label={b.starred ? "Unstar board" : "Star board"}
                  onClick={(e) => {
                    e.preventDefault()
                    toggleStar(b.id)
                  }}
                  className={cn(
                    "absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-background/85 text-muted-foreground shadow-sm backdrop-blur transition-all hover:text-foreground",
                    b.starred
                      ? "opacity-100"
                      : "opacity-0 group-hover/board:opacity-100",
                  )}
                >
                  <Star
                    className={cn("h-3.5 w-3.5", b.starred && "fill-primary text-primary")}
                  />
                </button>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
