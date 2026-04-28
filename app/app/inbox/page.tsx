"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "motion/react"
import {
  AtSign,
  Bell,
  Calendar,
  Check,
  CheckCheck,
  CircleAlert,
  Inbox as InboxIcon,
  MessageSquare,
  UserPlus,
} from "lucide-react"
import { useApp, timeAgo } from "@/lib/app-store"
import { MemberAvatar } from "@/components/app/avatar"
import { cn } from "@/lib/utils"

type Filter = "all" | "unread" | "mentions" | "assigned"

const ICON: Record<string, React.ComponentType<{ className?: string }>> = {
  mention: AtSign,
  assigned: UserPlus,
  due: Calendar,
  comment: MessageSquare,
  invite: UserPlus,
}

export default function InboxPage() {
  const notifications = useApp((s) => s.notifications)
  const members = useApp((s) => s.members)
  const markAll = useApp((s) => s.markAllNotificationsRead)
  const toggleRead = useApp((s) => s.toggleNotificationRead)

  const [filter, setFilter] = React.useState<Filter>("all")

  const filtered = notifications.filter((n) => {
    if (filter === "unread") return !n.read
    if (filter === "mentions") return n.type === "mention"
    if (filter === "assigned") return n.type === "assigned"
    return true
  })

  const counts = {
    all: notifications.length,
    unread: notifications.filter((n) => !n.read).length,
    mentions: notifications.filter((n) => n.type === "mention").length,
    assigned: notifications.filter((n) => n.type === "assigned").length,
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
            Inbox
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            All your notifications
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Mentions, assignments, due dates — triaged in one place.
          </p>
        </div>
        <button
          type="button"
          onClick={markAll}
          disabled={counts.unread === 0}
          className="inline-flex h-9 items-center gap-1.5 self-start rounded-lg border border-border/70 bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCheck className="h-3.5 w-3.5" /> Mark all read
        </button>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap items-center gap-1 rounded-xl border border-border/70 bg-secondary/40 p-1">
        {(
          [
            { key: "all", label: "All", icon: InboxIcon },
            { key: "unread", label: "Unread", icon: CircleAlert },
            { key: "mentions", label: "Mentions", icon: AtSign },
            { key: "assigned", label: "Assigned", icon: UserPlus },
          ] as { key: Filter; label: string; icon: typeof InboxIcon }[]
        ).map((t) => {
          const Icon = t.icon
          const active = filter === t.key
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setFilter(t.key)}
              className={cn(
                "relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {active && (
                <motion.span
                  layoutId="inbox-tab-pill"
                  className="absolute inset-0 -z-10 rounded-lg bg-background shadow-sm ring-1 ring-border/70"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <Icon className="h-3.5 w-3.5" />
              {t.label}
              <span className="rounded-full bg-secondary px-1.5 text-[10px] font-medium text-muted-foreground">
                {counts[t.key]}
              </span>
            </button>
          )
        })}
      </div>

      {/* List */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-border/70 bg-card">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Bell className="h-5 w-5" />
            </span>
            <p className="mt-3 text-base font-semibold text-foreground">All caught up</p>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              You&apos;ve got nothing waiting. Take a breath, or check your boards.
            </p>
          </div>
        ) : (
          <ul>
            {filtered.map((n, i) => {
              const actor = members.find((m) => m.id === n.actorId)
              if (!actor) return null
              const Icon = ICON[n.type] ?? Bell
              return (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.02 }}
                  className={cn(
                    "group relative border-b border-border/60 last:border-b-0",
                    !n.read && "bg-primary/[0.04]",
                  )}
                >
                  <div className="flex gap-3 px-5 py-4">
                    <Link
                      href={n.href}
                      onClick={() => {
                        if (!n.read) toggleRead(n.id)
                      }}
                      className="flex flex-1 gap-3"
                    >
                      <div className="relative">
                        <MemberAvatar member={actor} size={36} />
                        <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-background text-foreground/70 ring-2 ring-background">
                          <Icon className="h-2.5 w-2.5" />
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm leading-snug text-foreground">
                          <span className="font-medium">{actor.name}</span>{" "}
                          <span className="text-muted-foreground">{n.body}</span>
                        </p>
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          {timeAgo(n.createdAt)}
                          <span className="mx-1.5 text-muted-foreground/50">·</span>
                          <span className="capitalize">{n.type}</span>
                        </p>
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleRead(n.id)}
                      aria-label={n.read ? "Mark as unread" : "Mark as read"}
                      className={cn(
                        "h-7 w-7 shrink-0 rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                        n.read ? "opacity-0 group-hover:opacity-100" : "opacity-100",
                      )}
                    >
                      {n.read ? (
                        <CircleAlert className="mx-auto h-3.5 w-3.5" />
                      ) : (
                        <Check className="mx-auto h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </motion.li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
