"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import {
  ArrowRight,
  Home,
  Inbox,
  KanbanSquare,
  Plus,
  Search,
  Settings,
  Sparkles,
  Star,
  Users,
} from "lucide-react"
import { useApp } from "@/lib/app-store"
import { cn } from "@/lib/utils"

type CmdContext = {
  open: boolean
  setOpen: (v: boolean) => void
}
const Ctx = React.createContext<CmdContext | null>(null)

export function useCommand() {
  const ctx = React.useContext(Ctx)
  if (!ctx) throw new Error("useCommand outside provider")
  return ctx
}

export function CommandPaletteProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()
  const boards = useApp((s) => s.boards)
  const cards = useApp((s) => s.cards)
  const createBoard = useApp((s) => s.createBoard)

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((v) => !v)
      }
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  const [q, setQ] = React.useState("")
  React.useEffect(() => {
    if (!open) setQ("")
  }, [open])

  const ql = q.trim().toLowerCase()
  const filteredBoards = ql
    ? boards.filter((b) => b.name.toLowerCase().includes(ql))
    : boards.slice(0, 4)
  const filteredCards = ql
    ? cards.filter((c) => c.title.toLowerCase().includes(ql)).slice(0, 6)
    : []

  const navItems = [
    { label: "Home", href: "/app", icon: Home },
    { label: "Boards", href: "/app/boards", icon: KanbanSquare },
    { label: "Inbox", href: "/app/inbox", icon: Inbox },
    { label: "Members", href: "/app/members", icon: Users },
    { label: "Settings", href: "/app/settings", icon: Settings },
  ].filter((i) => (ql ? i.label.toLowerCase().includes(ql) : true))

  const go = (href: string) => {
    setOpen(false)
    router.push(href)
  }

  return (
    <Ctx.Provider value={{ open, setOpen }}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[80]"
          >
            <button
              aria-label="Close"
              type="button"
              className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ y: 10, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 10, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-[12vh] w-[min(94vw,640px)] -translate-x-1/2 overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-border/70 px-4">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search boards, cards, or jump to..."
                  className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
                <kbd className="hidden h-6 items-center rounded-md border border-border bg-secondary px-1.5 text-[10px] font-medium text-muted-foreground sm:inline-flex">
                  ESC
                </kbd>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-2">
                {navItems.length > 0 && (
                  <Group label="Navigate">
                    {navItems.map((i) => (
                      <Item key={i.href} icon={i.icon} label={i.label} onClick={() => go(i.href)} hint={i.label} />
                    ))}
                  </Group>
                )}

                {filteredBoards.length > 0 && (
                  <Group label="Boards">
                    {filteredBoards.map((b) => (
                      <Item
                        key={b.id}
                        icon={Star}
                        iconAccent={b.starred ? "fill-primary text-primary" : undefined}
                        label={b.name}
                        hint={b.description || "Open board"}
                        swatch={b.background}
                        onClick={() => go(`/app/boards/${b.id}`)}
                      />
                    ))}
                  </Group>
                )}

                {filteredCards.length > 0 && (
                  <Group label="Cards">
                    {filteredCards.map((c) => (
                      <Item
                        key={c.id}
                        icon={ArrowRight}
                        label={c.title}
                        hint="Jump to card"
                        onClick={() => go(`/app/boards/${c.boardId}?card=${c.id}`)}
                      />
                    ))}
                  </Group>
                )}

                <Group label="Actions">
                  <Item
                    icon={Plus}
                    label="Create new board"
                    hint="Start fresh in this workspace"
                    onClick={() => {
                      const b = createBoard("Untitled board")
                      go(`/app/boards/${b.id}`)
                    }}
                  />
                  <Item
                    icon={Sparkles}
                    label="Ask AI to summarize this workspace"
                    hint="Coming soon"
                    onClick={() => setOpen(false)}
                  />
                </Group>

                {q && navItems.length === 0 && filteredBoards.length === 0 && filteredCards.length === 0 && (
                  <div className="px-3 py-10 text-center">
                    <div className="text-sm font-medium text-foreground">No results</div>
                    <div className="mt-1 text-xs text-muted-foreground">Try another keyword</div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 border-t border-border/70 bg-secondary/40 px-4 py-2 text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-border bg-background px-1">↵</kbd> open
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-border bg-background px-1">↑↓</kbd> navigate
                </span>
                <span className="ml-auto flex items-center gap-1">
                  Powered by <span className="font-semibold text-foreground">Stacka</span>
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  )
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-2 last:mb-0">
      <div className="px-2 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </div>
      <ul className="grid gap-0.5">{children}</ul>
    </div>
  )
}

function Item({
  icon: Icon,
  label,
  hint,
  onClick,
  swatch,
  iconAccent,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  hint?: string
  onClick: () => void
  swatch?: string
  iconAccent?: string
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-secondary"
      >
        {swatch ? (
          <span className="h-5 w-5 shrink-0 rounded ring-1 ring-border/60" style={{ background: swatch }} />
        ) : (
          <Icon className={cn("h-4 w-4 text-muted-foreground", iconAccent)} />
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-foreground">{label}</span>
          {hint && <span className="block truncate text-[11px] text-muted-foreground">{hint}</span>}
        </span>
        <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
      </button>
    </li>
  )
}
