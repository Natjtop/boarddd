"use client"

import * as React from "react"
import { useDroppable } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { motion } from "motion/react"
import { MoreHorizontal, Plus, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useApp } from "@/lib/app-store"
import type { Card as TCard, List as TList } from "@/lib/app-store"
import { KanbanCard } from "./card"

export function KanbanList({
  list,
  cards,
  onOpenCard,
}: {
  list: TList
  cards: TCard[]
  onOpenCard: (id: string) => void
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: list.id,
    data: { type: "list", listId: list.id },
  })

  const renameList = useApp((s) => s.renameList)
  const addCard = useApp((s) => s.addCard)
  const removeList = useApp((s) => s.removeList)

  const [editingTitle, setEditingTitle] = React.useState(false)
  const [title, setTitle] = React.useState(list.title)
  const [adding, setAdding] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const draftRef = React.useRef<HTMLTextAreaElement>(null)

  React.useEffect(() => {
    if (adding) draftRef.current?.focus()
  }, [adding])

  const submitTitle = () => {
    setEditingTitle(false)
    if (title.trim() && title !== list.title) renameList(list.id, title.trim())
    else setTitle(list.title)
  }

  const submitCard = () => {
    if (draft.trim()) addCard(list.id, draft.trim())
    setDraft("")
    setAdding(false)
  }

  return (
    <div className="flex h-full w-[300px] shrink-0 flex-col">
      <div
        ref={setNodeRef}
        className={cn(
          "flex h-full flex-col gap-2 rounded-2xl border border-border/70 bg-secondary/50 p-2 transition-colors",
          isOver && "border-primary/50 bg-primary/5",
        )}
      >
        <div className="flex items-center gap-1.5 px-1.5 pt-1">
          {editingTitle ? (
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={submitTitle}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitTitle()
                if (e.key === "Escape") {
                  setTitle(list.title)
                  setEditingTitle(false)
                }
              }}
              className="h-7 flex-1 rounded-md border border-border bg-background px-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-primary/40"
            />
          ) : (
            <button
              type="button"
              onClick={() => setEditingTitle(true)}
              className="flex flex-1 items-center gap-2 rounded-md px-1 py-0.5 text-left text-sm font-semibold text-foreground hover:bg-background/60"
            >
              <span className="truncate">{list.title}</span>
              <span className="rounded-full bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                {cards.length}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-background hover:text-foreground"
            aria-label="Add card"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (confirm(`Delete list "${list.title}"?`)) removeList(list.id)
            }}
            className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-background hover:text-foreground"
            aria-label="List options"
          >
            <MoreHorizontal className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto px-0.5 pb-1 [scrollbar-gutter:stable]">
          <SortableContext items={cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
            {cards.map((c) => (
              <motion.div
                key={c.id}
                layout
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              >
                <KanbanCard card={c} onOpen={onOpenCard} />
              </motion.div>
            ))}
          </SortableContext>

          {adding ? (
            <div className="rounded-xl border border-border bg-background p-2 shadow-sm">
              <textarea
                ref={draftRef}
                rows={3}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="What needs to be done?"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    submitCard()
                  }
                  if (e.key === "Escape") {
                    setAdding(false)
                    setDraft("")
                  }
                }}
                className="w-full resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <div className="mt-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={submitCard}
                  className="rounded-md bg-foreground px-3 py-1 text-xs font-medium text-background hover:opacity-90"
                >
                  Add card
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAdding(false)
                    setDraft("")
                  }}
                  className="flex h-7 w-7 items-center justify-center rounded text-muted-foreground hover:bg-secondary hover:text-foreground"
                  aria-label="Cancel"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAdding(true)}
              className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
            >
              <Plus className="h-3.5 w-3.5" /> Add a card
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
