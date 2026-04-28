"use client"

import * as React from "react"
import { motion } from "motion/react"
import { Crown, Mail, MoreHorizontal, Search, UserPlus } from "lucide-react"
import { useApp } from "@/lib/app-store"
import { MemberAvatar } from "@/components/app/avatar"
import { cn } from "@/lib/utils"

const ROLE_TONE: Record<string, string> = {
  Owner: "bg-primary/10 text-primary",
  Admin: "bg-blue-500/10 text-blue-600",
  Member: "bg-secondary text-foreground/80",
  Guest: "bg-amber-500/10 text-amber-600",
}

export default function MembersPage() {
  const members = useApp((s) => s.members)
  const ws = useApp((s) => s.workspaces.find((w) => w.id === s.currentWorkspaceId)!)

  const [q, setQ] = React.useState("")
  const [role, setRole] = React.useState<"All" | "Owner" | "Admin" | "Member" | "Guest">("All")

  const filtered = members
    .filter((m) => (role === "All" ? true : m.role === role))
    .filter((m) =>
      q
        ? m.name.toLowerCase().includes(q.toLowerCase()) ||
          m.email.toLowerCase().includes(q.toLowerCase())
        : true,
    )

  const counts = {
    All: members.length,
    Owner: members.filter((m) => m.role === "Owner").length,
    Admin: members.filter((m) => m.role === "Admin").length,
    Member: members.filter((m) => m.role === "Member").length,
    Guest: members.filter((m) => m.role === "Guest").length,
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
            {ws.name}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Members
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {members.length} people in this workspace ·{" "}
            {members.filter((m) => m.online).length} online now
          </p>
        </div>
        <button
          type="button"
          className="inline-flex h-10 items-center gap-1.5 self-start rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          <UserPlus className="h-4 w-4" /> Invite people
        </button>
      </div>

      {/* Stats */}
      <div className="mt-6 grid gap-3 sm:grid-cols-4">
        {(["Owner", "Admin", "Member", "Guest"] as const).map((r, i) => (
          <motion.div
            key={r}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            className="rounded-xl border border-border/70 bg-card p-4"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {r}s
            </p>
            <p className="mt-1 text-2xl font-semibold text-foreground">{counts[r]}</p>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-border/70 bg-secondary/40 p-1">
          {(["All", "Owner", "Admin", "Member", "Guest"] as const).map((r) => {
            const active = role === r
            return (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={cn(
                  "relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="members-tab-pill"
                    className="absolute inset-0 -z-10 rounded-lg bg-background shadow-sm ring-1 ring-border/70"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {r}
                <span className="ml-1.5 rounded-full bg-secondary px-1.5 text-[10px] font-medium text-muted-foreground">
                  {counts[r]}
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
            placeholder="Search members"
            className="h-10 w-full rounded-lg border border-border/70 bg-background pl-9 pr-3 text-sm outline-none transition-colors focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Table */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-border/70 bg-card">
        <div className="hidden grid-cols-12 gap-4 border-b border-border/70 bg-secondary/30 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:grid">
          <div className="col-span-5">Member</div>
          <div className="col-span-3">Role</div>
          <div className="col-span-3">Status</div>
          <div className="col-span-1 text-right" />
        </div>
        <ul>
          {filtered.map((m, i) => (
            <motion.li
              key={m.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.02 }}
              className="grid grid-cols-1 gap-y-2 border-b border-border/60 px-5 py-4 last:border-b-0 hover:bg-secondary/40 sm:grid-cols-12 sm:gap-4 sm:gap-y-0"
            >
              <div className="col-span-5 flex items-center gap-3">
                <MemberAvatar member={m} size={36} showStatus />
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 truncate text-sm font-medium text-foreground">
                    {m.name}
                    {m.role === "Owner" && (
                      <Crown className="h-3 w-3 text-primary" aria-label="Owner" />
                    )}
                  </p>
                  <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                    <Mail className="h-3 w-3" /> {m.email}
                  </p>
                </div>
              </div>
              <div className="col-span-3 flex items-center">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium",
                    ROLE_TONE[m.role],
                  )}
                >
                  {m.role}
                </span>
              </div>
              <div className="col-span-3 flex items-center text-xs text-muted-foreground">
                {m.online ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-600">
                    <span className="relative inline-flex h-1.5 w-1.5">
                      <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
                      <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    Active now
                  </span>
                ) : (
                  <span>Offline</span>
                )}
              </div>
              <div className="col-span-1 flex items-center justify-end">
                <button
                  type="button"
                  aria-label="Member options"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  )
}
