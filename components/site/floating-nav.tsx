"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react"
import { ChevronDown, Menu, Sparkles, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Logo } from "./logo"

type NavItem = {
  label: string
  href?: string
  children?: { label: string; desc: string; href: string }[]
}

const NAV: NavItem[] = [
  {
    label: "Product",
    children: [
      { label: "Boards", desc: "Kanban that flows with your team.", href: "/features#boards" },
      { label: "Automations", desc: "Rules, triggers, scheduled actions.", href: "/features#automations" },
      { label: "AI", desc: "Summaries, drafts, smart suggestions.", href: "/features#ai" },
      { label: "Integrations", desc: "Slack, GitHub, Figma, and 40+ more.", href: "/features#integrations" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Resources",
    children: [
      { label: "Customers", desc: "Stories from teams shipping with Stacka.", href: "/customers" },
      { label: "Changelog", desc: "Weekly product updates.", href: "/changelog" },
      { label: "Contact", desc: "Talk to a human.", href: "/contact" },
    ],
  },
]

export function FloatingNav() {
  const pathname = usePathname()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = React.useState(false)
  const [open, setOpen] = React.useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [topOffset, setTopOffset] = React.useState(0)

  // Measure the announcement bar so the floating nav never overlaps it.
  // We use a ref in addition to state so the scroll listener always reads the
  // freshest banner height (state would be stale inside the closure).
  const bannerHRef = React.useRef(0)
  React.useEffect(() => {
    const banner = document.querySelector<HTMLElement>("[data-announcement-bar]")
    if (!banner) {
      bannerHRef.current = 0
      setTopOffset(0)
      return
    }
    const update = () => {
      const h = banner.offsetHeight
      bannerHRef.current = h
      setTopOffset(Math.max(0, h - window.scrollY))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(banner)
    window.addEventListener("resize", update)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", update)
    }
  }, [pathname])

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 24)
    setTopOffset(Math.max(0, bannerHRef.current - v))
  })

  React.useEffect(() => {
    setMobileOpen(false)
    setOpen(null)
  }, [pathname])

  return (
    <>
      <div
        style={{ transform: `translate3d(0, ${topOffset}px, 0)` }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center will-change-transform"
      >
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Primary"
          className={cn(
            "pointer-events-auto relative mt-3 flex items-center gap-1 rounded-full border transition-all duration-300 sm:mt-4",
            scrolled
              ? "border-border/70 bg-background/75 px-2 py-1.5 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.18)] backdrop-blur-xl supports-[backdrop-filter]:bg-background/60"
              : "border-border/50 bg-background/50 px-3 py-2 shadow-[0_4px_24px_-8px_rgb(0_0_0/0.12)] backdrop-blur-md supports-[backdrop-filter]:bg-background/40",
          )}
          onMouseLeave={() => setOpen(null)}
        >
          <Link
            href="/"
            className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold tracking-tight transition-colors hover:bg-secondary/70"
          >
            <Logo size={20} />
            <span>Stacka</span>
          </Link>

          <div className="mx-1 hidden h-5 w-px bg-border/70 md:block" />

          <ul className="hidden items-center md:flex">
            {NAV.map((item) => {
              const active =
                (item.href && pathname === item.href) ||
                (item.children &&
                  item.children.some((c) => pathname.startsWith(c.href.split("#")[0])))

              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpen(item.children ? item.label : null)}
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={cn(
                        "relative flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors",
                        active ? "text-foreground" : "text-foreground/70 hover:text-foreground",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="floating-nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-secondary"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      {item.label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className={cn(
                        "relative flex h-9 items-center gap-1 rounded-full px-4 text-sm font-medium transition-colors",
                        active || open === item.label
                          ? "text-foreground"
                          : "text-foreground/70 hover:text-foreground",
                      )}
                      onClick={() => setOpen(open === item.label ? null : item.label)}
                      aria-expanded={open === item.label}
                    >
                      {(active || open === item.label) && (
                        <motion.span
                          layoutId="floating-nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-secondary"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform",
                          open === item.label && "rotate-180",
                        )}
                      />
                    </button>
                  )}

                  <AnimatePresence>
                    {item.children && open === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-2.5"
                      >
                        {/* Invisible hover bridge so the cursor can reach the panel without closing it */}
                        <div className="overflow-hidden rounded-2xl border border-border/70 bg-popover/95 p-2 shadow-2xl backdrop-blur-xl">
                          <ul className="grid gap-1">
                            {item.children.map((child) => (
                              <li key={child.label}>
                                <Link
                                  href={child.href}
                                  className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-secondary/80"
                                >
                                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <Sparkles className="h-3.5 w-3.5" />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="block text-sm font-medium text-foreground">
                                      {child.label}
                                    </span>
                                    <span className="mt-0.5 block text-xs text-muted-foreground">
                                      {child.desc}
                                    </span>
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>

          <div className="mx-1 hidden h-5 w-px bg-border/70 md:block" />

          <div className="hidden items-center gap-1 md:flex">
            <Link
              href="/login"
              className="flex h-9 items-center rounded-full px-4 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary/70 hover:text-foreground"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="group relative flex h-9 items-center gap-1.5 overflow-hidden rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-transform hover:-translate-y-px"
            >
              <span className="relative z-10">Start free</span>
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
            </Link>
          </div>

          <button
            type="button"
            className="ml-auto flex h-9 w-9 items-center justify-center rounded-full text-foreground/80 transition-colors hover:bg-secondary/70 md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </motion.nav>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] md:hidden"
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-3 top-3 overflow-hidden rounded-3xl border border-border bg-background p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 text-base font-semibold">
                  <Logo size={22} />
                  Stacka
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-foreground/80 hover:bg-secondary"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 grid gap-1">
                {NAV.flatMap((item) =>
                  item.children
                    ? item.children.map((c) => ({ label: c.label, href: c.href }))
                    : [{ label: item.label, href: item.href! }],
                ).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-xl px-3 py-3 text-base font-medium text-foreground/90 transition-colors hover:bg-secondary"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="mt-4 grid gap-2">
                <Link
                  href="/login"
                  className="flex h-11 items-center justify-center rounded-full border border-border text-sm font-medium hover:bg-secondary"
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className="flex h-11 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground shadow-sm hover:opacity-95"
                >
                  Start free
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div aria-hidden className="h-20" />
    </>
  )
}
