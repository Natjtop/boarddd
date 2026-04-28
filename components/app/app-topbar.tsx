"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight, Plus, Search, Slash } from "lucide-react"
import { useApp } from "@/lib/app-store"
import { useCommand } from "./command-palette"
import { NotificationPanel } from "./notification-panel"
import { UserMenu } from "./user-menu"
import { AvatarStack } from "./avatar"
import { MobileNav } from "./mobile-nav"

export function AppTopbar() {
  const pathname = usePathname()
  const { setOpen } = useCommand()
  const boards = useApp((s) => s.boards)
  const members = useApp((s) => s.members)
  const ws = useApp((s) => s.workspaces.find((w) => w.id === s.currentWorkspaceId)!)

  const seg = pathname.split("/").filter(Boolean) // ["app", ...]
  const isBoard = seg[1] === "boards" && seg[2]
  const board = isBoard ? boards.find((b) => b.id === seg[2]) : null
  const onlineMembers = members.filter((m) => m.online)

  const titleMap: Record<string, string> = {
    "/app": "Home",
    "/app/boards": "Boards",
    "/app/inbox": "Inbox",
    "/app/members": "Members",
    "/app/settings": "Settings",
  }
  const pageTitle = board?.name ?? titleMap[pathname] ?? "Stacka"

  const isMac =
    typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform)

  return (
    <header className="flex h-14 items-center gap-2 border-b border-border/70 bg-background/80 px-3 backdrop-blur-sm sm:gap-3 sm:px-4">
      <MobileNav />
      <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
        <Link
          href="/app"
          className="hidden font-medium text-foreground/80 hover:text-foreground sm:inline"
        >
          {ws.name}
        </Link>
        <Slash
          className="hidden h-3.5 w-3.5 text-muted-foreground/60 sm:inline-block"
          strokeWidth={1.5}
        />
        <span className="truncate font-semibold text-foreground">{pageTitle}</span>
        {isBoard && board && (
          <>
            <ChevronRight className="hidden h-3.5 w-3.5 text-muted-foreground/60 md:inline-block" />
            <span className="hidden truncate text-xs text-muted-foreground md:inline">
              {board.visibility} board
            </span>
          </>
        )}
      </nav>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="hidden h-9 items-center gap-2 rounded-lg border border-border/70 bg-secondary/40 px-2.5 text-xs text-muted-foreground transition-colors hover:bg-secondary md:flex md:w-[260px] lg:w-[320px]"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="flex-1 text-left">Search anything</span>
          <kbd className="rounded border border-border bg-background px-1 font-medium">
            {isMac ? "⌘" : "Ctrl"}K
          </kbd>
        </button>

        {isBoard && (
          <div className="hidden items-center gap-2 lg:flex">
            <span className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              Online
            </span>
            <AvatarStack members={onlineMembers} max={4} size={26} />
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-9 items-center justify-center rounded-lg text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground md:hidden"
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
        </button>

        <button
          type="button"
          className="hidden h-9 items-center gap-1.5 rounded-lg bg-foreground px-3 text-xs font-medium text-background transition-opacity hover:opacity-90 sm:flex"
        >
          <Plus className="h-3.5 w-3.5" /> Invite
        </button>

        <NotificationPanel />
        <UserMenu />
      </div>
    </header>
  )
}
