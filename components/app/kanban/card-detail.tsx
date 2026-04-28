"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import {
  Calendar,
  CheckSquare,
  MessageSquare,
  Paperclip,
  Send,
  Tag,
  Trash2,
  Users,
  X,
} from "lucide-react"
import { useApp, dueLabel, timeAgo } from "@/lib/app-store"
import { MemberAvatar } from "../avatar"
import { cn } from "@/lib/utils"

export function CardDetail({
  cardId,
  onClose,
}: {
  cardId: string
  onClose: () => void
}) {
  const card = useApp((s) => s.cards.find((c) => c.id === cardId))
  const list = useApp((s) =>
    card ? s.lists.find((l) => l.id === card.listId) : undefined,
  )
  const members = useApp((s) => s.members)
  const labels = useApp((s) => s.labels)

  const updateCard = useApp((s) => s.updateCard)
  const removeCard = useApp((s) => s.removeCard)
  const toggleChecklistItem = useApp((s) => s.toggleChecklistItem)
  const addChecklistItem = useApp((s) => s.addChecklistItem)
  const addComment = useApp((s) => s.addComment)

  const [title, setTitle] = React.useState(card?.title ?? "")
  const [description, setDescription] = React.useState(card?.description ?? "")
  const [comment, setComment] = React.useState("")
  const [newItem, setNewItem] = React.useState("")
  const [showAddItem, setShowAddItem] = React.useState(false)

  React.useEffect(() => {
    setTitle(card?.title ?? "")
    setDescription(card?.description ?? "")
  }, [card?.id, card?.title, card?.description])

  // Close on Escape
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [onClose])

  if (!card) return null

  const cardLabels = card.labels
    .map((id) => labels.find((l) => l.id === id))
    .filter(Boolean) as typeof labels
  const cardMembers = card.assignees
    .map((id) => members.find((m) => m.id === id))
    .filter(Boolean) as typeof members
  const due = dueLabel(card.due)

  const checklistDone = card.checklist.filter((i) => i.done).length
  const checklistTotal = card.checklist.length
  const checklistPct = checklistTotal
    ? Math.round((checklistDone / checklistTotal) * 100)
    : 0

  const toggleAssignee = (memberId: string) => {
    const next = card.assignees.includes(memberId)
      ? card.assignees.filter((id) => id !== memberId)
      : [...card.assignees, memberId]
    updateCard(card.id, { assignees: next })
  }

  const toggleLabel = (labelId: string) => {
    const next = card.labels.includes(labelId)
      ? card.labels.filter((id) => id !== labelId)
      : [...card.labels, labelId]
    updateCard(card.id, { labels: next })
  }

  const handleAddItem = () => {
    if (!newItem.trim()) {
      setShowAddItem(false)
      return
    }
    addChecklistItem(card.id, newItem.trim())
    setNewItem("")
    setShowAddItem(false)
  }

  const handleAddComment = () => {
    if (!comment.trim()) return
    addComment(card.id, comment.trim())
    setComment("")
  }

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="fixed inset-0 z-[70]"
      >
        <button
          aria-label="Close"
          type="button"
          onClick={onClose}
          className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        />
        <motion.aside
          role="dialog"
          aria-modal="true"
          initial={{ x: 32, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 32, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-0 top-0 flex h-full w-full max-w-[640px] flex-col border-l border-border/70 bg-background shadow-2xl"
        >
          {card.cover && (
            <span
              aria-hidden
              className="block h-3"
              style={{ background: card.cover }}
            />
          )}

          {/* Top bar */}
          <div className="flex items-center justify-between gap-2 border-b border-border/60 px-4 py-3 sm:px-5">
            <p className="min-w-0 truncate text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              In <span className="text-foreground">{list?.title}</span>
            </p>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => updateCard(card.id, { done: !card.done })}
                className={cn(
                  "flex h-8 items-center gap-1.5 rounded-lg px-2 text-xs font-medium transition-colors sm:px-2.5",
                  card.done
                    ? "bg-emerald-500/10 text-emerald-600"
                    : "text-foreground/70 hover:bg-secondary hover:text-foreground",
                )}
                aria-label={card.done ? "Mark as incomplete" : "Mark complete"}
              >
                <CheckSquare className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {card.done ? "Completed" : "Mark complete"}
                </span>
                <span className="sm:hidden">
                  {card.done ? "Done" : "Mark"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm(`Delete "${card.title}"?`)) {
                    removeCard(card.id)
                    onClose()
                  }
                }}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                aria-label="Delete card"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-5">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() => {
                if (title.trim() && title !== card.title)
                  updateCard(card.id, { title: title.trim() })
              }}
              className={cn(
                "w-full rounded-lg border border-transparent bg-transparent px-2 py-1 text-2xl font-semibold tracking-tight text-foreground outline-none transition-colors hover:border-border focus:border-primary/40",
                card.done && "line-through decoration-muted-foreground/60",
              )}
            />

            {/* Meta strip */}
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3 text-xs">
              <Meta icon={Users} label="Assignees">
                <div className="flex items-center gap-1">
                  {cardMembers.length === 0 ? (
                    <span className="text-muted-foreground">Unassigned</span>
                  ) : (
                    cardMembers.map((m) => (
                      <MemberAvatar key={m.id} member={m} size={22} />
                    ))
                  )}
                </div>
              </Meta>
              <Meta icon={Tag} label="Labels">
                {cardLabels.length === 0 ? (
                  <span className="text-muted-foreground">None</span>
                ) : (
                  <div className="flex flex-wrap gap-1">
                    {cardLabels.map((l) => (
                      <span
                        key={l.id}
                        className="inline-flex h-5 items-center rounded px-1.5 text-[10px] font-medium uppercase tracking-wide"
                        style={{
                          background: `color-mix(in oklch, ${l.color} 20%, transparent)`,
                          color: l.color,
                        }}
                      >
                        {l.name}
                      </span>
                    ))}
                  </div>
                )}
              </Meta>
              {due && (
                <Meta icon={Calendar} label="Due">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-md px-1.5 py-0.5 text-[11px]",
                      due.tone === "danger" && "bg-destructive/10 text-destructive",
                      due.tone === "warn" && "bg-amber-500/10 text-amber-600",
                      due.tone === "neutral" && "bg-secondary text-foreground/80",
                    )}
                  >
                    {due.text}
                  </span>
                </Meta>
              )}
              {card.attachments > 0 && (
                <Meta icon={Paperclip} label="Files">
                  <span>{card.attachments}</span>
                </Meta>
              )}
            </div>

            {/* Description */}
            <section className="mt-7">
              <SectionTitle>Description</SectionTitle>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={() => updateCard(card.id, { description: description.trim() })}
                placeholder="Add a more detailed description…"
                rows={4}
                className="mt-2 w-full resize-y rounded-lg border border-border bg-background px-3 py-2 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
              />
            </section>

            {/* Labels picker */}
            <section className="mt-7">
              <SectionTitle>Labels</SectionTitle>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {labels.map((l) => {
                  const active = card.labels.includes(l.id)
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => toggleLabel(l.id)}
                      className={cn(
                        "inline-flex h-7 items-center rounded-md px-2 text-[11px] font-medium uppercase tracking-wide transition-all",
                        active ? "ring-2" : "opacity-70 hover:opacity-100",
                      )}
                      style={{
                        background: `color-mix(in oklch, ${l.color} ${active ? 22 : 14}%, transparent)`,
                        color: l.color,
                        boxShadow: active
                          ? `0 0 0 2px color-mix(in oklch, ${l.color} 30%, transparent)`
                          : undefined,
                      }}
                    >
                      {l.name}
                    </button>
                  )
                })}
              </div>
            </section>

            {/* Members picker */}
            <section className="mt-7">
              <SectionTitle>Assignees</SectionTitle>
              <div className="mt-2 grid gap-1 sm:grid-cols-2">
                {members.map((m) => {
                  const active = card.assignees.includes(m.id)
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggleAssignee(m.id)}
                      className={cn(
                        "flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors",
                        active
                          ? "bg-primary/10 text-foreground"
                          : "text-foreground/80 hover:bg-secondary",
                      )}
                    >
                      <MemberAvatar member={m} size={24} />
                      <span className="flex-1 truncate">{m.name}</span>
                      {active && (
                        <span className="text-[10px] font-medium uppercase tracking-wide text-primary">
                          On
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </section>

            {/* Checklist */}
            {(checklistTotal > 0 || showAddItem) && (
              <section className="mt-7">
                <div className="flex items-center justify-between">
                  <SectionTitle>
                    Checklist{" "}
                    <span className="ml-2 text-xs font-normal text-muted-foreground">
                      {checklistDone}/{checklistTotal}
                    </span>
                  </SectionTitle>
                  <button
                    type="button"
                    onClick={() => setShowAddItem(true)}
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Add item
                  </button>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-secondary">
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: `${checklistPct}%` }}
                    transition={{ duration: 0.5 }}
                    className="block h-full rounded-full bg-emerald-500"
                  />
                </div>
                <ul className="mt-3 space-y-1">
                  {card.checklist.map((item) => (
                    <li key={item.id} className="group flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleChecklistItem(card.id, item.id)}
                        aria-pressed={item.done}
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors",
                          item.done
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : "border-border hover:border-foreground/40",
                        )}
                      >
                        {item.done && <CheckSquare className="h-3 w-3" />}
                      </button>
                      <span
                        className={cn(
                          "flex-1 text-sm",
                          item.done && "text-muted-foreground line-through",
                        )}
                      >
                        {item.text}
                      </span>
                    </li>
                  ))}
                  {showAddItem && (
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 shrink-0 rounded border border-dashed border-border" />
                      <input
                        autoFocus
                        value={newItem}
                        onChange={(e) => setNewItem(e.target.value)}
                        onBlur={handleAddItem}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleAddItem()
                          if (e.key === "Escape") {
                            setShowAddItem(false)
                            setNewItem("")
                          }
                        }}
                        placeholder="Add an item…"
                        className="h-7 flex-1 rounded-md border border-border bg-background px-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
                      />
                    </li>
                  )}
                </ul>
                {!showAddItem && (
                  <button
                    type="button"
                    onClick={() => setShowAddItem(true)}
                    className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                  >
                    + Add item
                  </button>
                )}
              </section>
            )}

            {checklistTotal === 0 && !showAddItem && (
              <section className="mt-7">
                <button
                  type="button"
                  onClick={() => setShowAddItem(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-border px-3 py-2 text-xs text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                >
                  <CheckSquare className="h-3.5 w-3.5" />
                  Add a checklist
                </button>
              </section>
            )}

            {/* Comments */}
            <section className="mt-7">
              <SectionTitle>
                <MessageSquare className="mr-1.5 inline-block h-3.5 w-3.5" />
                Comments{" "}
                <span className="ml-1 text-xs font-normal text-muted-foreground">
                  {card.comments.length}
                </span>
              </SectionTitle>
              <ul className="mt-3 space-y-3">
                {card.comments.map((c) => {
                  const author = members.find((m) => m.id === c.authorId)
                  if (!author) return null
                  return (
                    <li key={c.id} className="flex gap-3">
                      <MemberAvatar member={author} size={28} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-medium text-foreground">
                            {author.name}
                          </span>
                          <span className="text-[11px] text-muted-foreground">
                            {timeAgo(c.createdAt)}
                          </span>
                        </div>
                        <p className="mt-1 rounded-lg bg-secondary/50 px-3 py-2 text-sm leading-relaxed text-foreground">
                          {c.body}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>

              {/* New comment */}
              <div className="mt-4 flex gap-3">
                <MemberAvatar
                  member={members.find((m) => m.id === "u_you")!}
                  size={28}
                />
                <div className="flex-1">
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    onKeyDown={(e) => {
                      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                        e.preventDefault()
                        handleAddComment()
                      }
                    }}
                    placeholder="Write a comment… (⌘ + Enter to send)"
                    rows={2}
                    className="w-full resize-y rounded-lg border border-border bg-background px-3 py-2 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
                  />
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={handleAddComment}
                      disabled={!comment.trim()}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-foreground px-3 text-xs font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Send className="h-3 w-3" /> Comment
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </motion.aside>
      </motion.div>
    </AnimatePresence>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
      {children}
    </h3>
  )
}

function Meta({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
        <Icon className="h-3 w-3" /> {label}
      </span>
      <div>{children}</div>
    </div>
  )
}
