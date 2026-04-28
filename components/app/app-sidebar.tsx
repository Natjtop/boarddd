"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import {
  ChevronDown,
  Home,
  Inbox,
  KanbanSquare,
  Plus,
  Settings,
  Sparkles,
  Star,
  Users,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useApp } from "@/lib/app-store"
import { Logo } from "@/components/site/logo"

const NAV = [
  { label: "Home", href: "/app", icon: Home },
  { label: "Boards", href: "/app/boards", icon: KanbanSquare },
  { label: "Inbox", href: "/app/inbox", icon: Inbox, badge: true },
  { label: "Members", href: "/app/members", icon: Users },
  { label: "Settings", href: "/app/settings", icon: Settings },
]

export function AppSidebar({ fluid = false }: { fluid?: boolean } = {}) {
  const pathname = usePathname()
  const router = useRouter()
  const [wsOpen, setWsOpen] = React.useState(false)

  const workspaces = useApp((s) => s.workspaces)
  const currentWorkspaceId = useApp((s) => s.currentWorkspaceId)
  const setCurrentWorkspace = useApp((s) => s.setCurrentWorkspace)
  const boards = useApp((s) => s.boards)
  const toggleStar = useApp((s) => s.toggleStar)
  const notifications = useApp((s) => s.notifications)
  const createBoard = useApp((s) => s.createBoard)

  const ws = workspaces.find((w) => w.id === currentWorkspaceId)!
  const wsBoards = boards.filter((b) => b.workspaceId === currentWorkspaceId)
  const starred = wsBoards.filter((b) => b.starred)
  const others = wsBoards.filter((b) => !b.starred)
  const unread = notifications.filter((n) => !n.read).length

  const handleCreate = () => {
    const b = createBoard("Untitled board")
    router.push(`/app/boards/${b.id}`)
  }

  return (
    <aside
      className={cn(
        "flex h-svh shrink-0 flex-col border-r border-border/70 bg-secondary/30",
        fluid ? "w-full" : "w-[260px]",
      )}
    >
      <div className="px-3 pt-4">
        <button
          type="button"
          onClick={() => setWsOpen((v) => !v)}
          className="flex w-full items-center gap-2 rounded-xl border border-border/70 bg-background/70 p-2 text-left transition-colors hover:bg-background"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold text-primary-foreground"
            style={{ background: "linear-gradient(135deg, oklch(0.72 0.16 47), oklch(0.66 0.18 25))" }}
          >
            {ws.initials}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{ws.name}</span>
            <span className="block truncate text-[11px] text-muted-foreground">{ws.plan} plan</span>
          </span>
          <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", wsOpen && "rotate-180")} />
        </button>

        <AnimatePresence initial={false}>
          {wsOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-1 grid gap-0.5 rounded-xl border border-border/70 bg-background p-1 shadow-sm">
                {workspaces.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => {
                      setCurrentWorkspace(w.id)
                      setWsOpen(false)
                    }}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-secondary",
                      w.id === currentWorkspaceId && "bg-secondary",
                    )}
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/15 text-[10px] font-semibold text-primary">
                      {w.initials}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{w.name}</span>
                    <span className="text-[10px] text-muted-foreground">{w.plan}</span>
                  </button>
                ))}
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-md border border-dashed border-border">
                    <Plus className="h-3 w-3" />
                  </span>
                  Create workspace
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <nav aria-label="App" className="mt-3 px-3">
        <ul className="grid gap-0.5">
          {NAV.map((item) => {
            const active = pathname === item.href || (item.href !== "/app" && pathname.startsWith(item.href))
            const Icon = item.icon
            return (
              <li key={item.href} className="relative">
                {active && (
                  <motion.span
                    layoutId="app-side-pill"
                    className="absolute inset-0 -z-10 rounded-lg bg-background shadow-sm ring-1 ring-border/70"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                    active ? "text-foreground" : "text-foreground/70 hover:text-foreground",
                  )}
                >
                  <Icon className={cn("h-4 w-4", active ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && unread > 0 && (
                    <span className="min-w-5 rounded-full bg-primary px-1.5 text-center text-[10px] font-semibold text-primary-foreground">
                      {unread}
                    </span>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mt-5 flex-1 overflow-y-auto px-3 pb-4">
        {starred.length > 0 && (
          <div className="mb-4">
            <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Starred
            </div>
            <ul className="grid gap-0.5">
              {starred.map((b) => (
                <BoardLink key={b.id} board={b} pathname={pathname} onStar={() => toggleStar(b.id)} />
              ))}
            </ul>
          </div>
        )}

        <div>
          <div className="flex items-center justify-between px-2 pb-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Boards
            </span>
            <button
              type="button"
              onClick={handleCreate}
              aria-label="Create board"
              className="flex h-5 w-5 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <ul className="grid gap-0.5">
            {others.map((b) => (
              <BoardLink key={b.id} board={b} pathname={pathname} onStar={() => toggleStar(b.id)} />
            ))}
            {others.length === 0 && starred.length === 0 && (
              <li className="px-2 py-2 text-xs text-muted-foreground">No boards yet</li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-border/70 p-3">
        <Link
          href="/app/settings"
          className="flex items-center gap-2 rounded-xl border border-dashed border-primary/40 bg-primary/5 px-3 py-2.5 text-xs text-foreground/80 transition-colors hover:bg-primary/10"
        >
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span className="flex-1 leading-tight">
            <span className="block font-semibold text-foreground">Upgrade to Business</span>
            <span className="block text-[11px] text-muted-foreground">Unlock automations and AI</span>
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-2 border-t border-border/70 px-3 py-2">
        <Logo
          href="/"
          size={14}
          className="text-xs text-muted-foreground hover:text-foreground"
        />
        <span className="ml-auto inline-flex items-center gap-1 text-[10px] text-muted-foreground">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          Synced
        </span>
      </div>
    </aside>
  )
}

function BoardLink({
  board,
  pathname,
  onStar,
}: {
  board: { id: string; name: string; background: string; starred: boolean }
  pathname: string
  onStar: () => void
}) {
  const href = `/app/boards/${board.id}`
  const active = pathname === href
  return (
    <li className="group/board relative">
      <Link
        href={href}
        className={cn(
          "flex items-center gap-2 rounded-lg px-2 py-1.5 pr-8 text-sm transition-colors",
          active ? "bg-background text-foreground shadow-sm ring-1 ring-border/70" : "text-foreground/75 hover:bg-secondary/70 hover:text-foreground",
        )}
      >
        <span
          className="h-4 w-4 shrink-0 rounded ring-1 ring-border/60"
          style={{ background: board.background }}
        />
        <span className="flex-1 truncate">{board.name}</span>
      </Link>
      <button
        type="button"
        onClick={onStar}
        className={cn(
          "absolute right-2 top-1/2 z-10 h-5 w-5 -translate-y-1/2 items-center justify-center rounded text-muted-foreground transition-colors hover:text-foreground",
          board.starred ? "flex" : "hidden group-hover/board:flex",
        )}
        aria-label={board.starred ? "Unstar" : "Star"}
      >
        <Star className={cn("h-3.5 w-3.5", board.starred && "fill-primary text-primary")} />
      </button>
    </li>
  )
}
