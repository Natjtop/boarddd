"use client"

import * as React from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { AtSign, Bell, Calendar, MessageSquare, UserPlus } from "lucide-react"
import { useApp, timeAgo } from "@/lib/app-store"
import { MemberAvatar } from "./avatar"
import { cn } from "@/lib/utils"

const ICON: Record<string, React.ComponentType<{ className?: string }>> = {
  mention: AtSign,
  assigned: UserPlus,
  due: Calendar,
  comment: MessageSquare,
  invite: UserPlus,
}

export function NotificationPanel() {
  const [open, setOpen] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)
  const notifications = useApp((s) => s.notifications)
  const members = useApp((s) => s.members)
  const markAll = useApp((s) => s.markAllNotificationsRead)
  const toggleRead = useApp((s) => s.toggleNotificationRead)

  const unread = notifications.filter((n) => !n.read).length

  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onClick)
    return () => document.removeEventListener("mousedown", onClick)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative flex h-9 w-9 items-center justify-center rounded-lg text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground"
        aria-label="Notifications"
      >
        <Bell className="h-4.5 w-4.5" />
        {unread > 0 && (
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-[calc(100%+8px)] z-30 w-[380px] overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
              <div>
                <div className="text-sm font-semibold">Inbox</div>
                <div className="text-xs text-muted-foreground">
                  {unread} unread {unread === 1 ? "notification" : "notifications"}
                </div>
              </div>
              <button
                type="button"
                onClick={markAll}
                className="text-xs font-medium text-primary hover:underline"
              >
                Mark all read
              </button>
            </div>
            <ul className="max-h-[420px] overflow-y-auto">
              {notifications.map((n) => {
                const actor = members.find((m) => m.id === n.actorId)
                if (!actor) return null
                const Icon = ICON[n.type] ?? Bell
                return (
                  <li key={n.id}>
                    <Link
                      href={n.href}
                      onClick={() => {
                        toggleRead(n.id)
                        setOpen(false)
                      }}
                      className={cn(
                        "flex gap-3 border-b border-border/50 px-4 py-3 transition-colors hover:bg-secondary/60",
                        !n.read && "bg-primary/[0.04]",
                      )}
                    >
                      <div className="relative">
                        <MemberAvatar member={actor} size={32} />
                        <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-background text-foreground/70 ring-2 ring-background">
                          <Icon className="h-2.5 w-2.5" />
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm leading-snug text-foreground">
                          <span className="font-medium">{actor.name}</span>{" "}
                          <span className="text-muted-foreground">{n.body}</span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-muted-foreground">{timeAgo(n.createdAt)}</div>
                      </div>
                      {!n.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <div className="border-t border-border/70 bg-secondary/40 px-4 py-2 text-center">
              <Link href="/app/inbox" onClick={() => setOpen(false)} className="text-xs font-medium text-foreground hover:text-primary">
                Open inbox
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
