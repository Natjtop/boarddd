"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import { ChevronsUpDown, LogOut, Settings, User as UserIcon, HelpCircle, Sparkles } from "lucide-react"
import { useApp } from "@/lib/app-store"
import { MemberAvatar } from "./avatar"

export function UserMenu() {
  const [open, setOpen] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)
  const router = useRouter()
  const me = useApp((s) => s.members.find((m) => m.id === "u_you")!)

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
        className="flex items-center gap-2 rounded-lg pl-1 pr-2 text-left transition-colors hover:bg-secondary"
      >
        <MemberAvatar member={me} size={28} showStatus />
        <span className="hidden flex-col leading-tight md:flex">
          <span className="text-xs font-semibold">{me.name}</span>
          <span className="text-[10px] text-muted-foreground">{me.email}</span>
        </span>
        <ChevronsUpDown className="hidden h-3.5 w-3.5 text-muted-foreground md:block" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-[calc(100%+8px)] z-30 w-64 overflow-hidden rounded-xl border border-border bg-popover p-1 shadow-2xl"
          >
            <div className="flex items-center gap-3 px-3 py-3">
              <MemberAvatar member={me} size={36} />
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold">{me.name}</div>
                <div className="truncate text-xs text-muted-foreground">{me.email}</div>
              </div>
            </div>
            <div className="my-1 h-px bg-border/70" />
            <MenuItem icon={UserIcon} label="Profile" onClick={() => { setOpen(false); router.push("/app/settings") }} />
            <MenuItem icon={Settings} label="Workspace settings" onClick={() => { setOpen(false); router.push("/app/settings") }} />
            <MenuItem icon={Sparkles} label="What's new" href="/changelog" onClick={() => setOpen(false)} />
            <MenuItem icon={HelpCircle} label="Support" href="/contact" onClick={() => setOpen(false)} />
            <div className="my-1 h-px bg-border/70" />
            <MenuItem icon={LogOut} label="Sign out" tone="danger" onClick={() => { setOpen(false); router.push("/login") }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function MenuItem({
  icon: Icon,
  label,
  onClick,
  href,
  tone = "default",
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  onClick?: () => void
  href?: string
  tone?: "default" | "danger"
}) {
  const cls =
    "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors hover:bg-secondary"
  const toneCls = tone === "danger" ? "text-destructive" : "text-foreground/85"
  if (href) {
    return (
      <Link href={href} onClick={onClick} className={`${cls} ${toneCls}`}>
        <Icon className="h-4 w-4" /> {label}
      </Link>
    )
  }
  return (
    <button type="button" onClick={onClick} className={`${cls} ${toneCls}`}>
      <Icon className="h-4 w-4" /> {label}
    </button>
  )
}
