"use client"

import * as React from "react"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { CheckSquare, Clock, MessageSquare, Paperclip } from "lucide-react"
import { cn } from "@/lib/utils"
import { useApp, dueLabel } from "@/lib/app-store"
import type { Card as TCard } from "@/lib/app-store"
import { AvatarStack } from "../avatar"

export function KanbanCard({
  card,
  onOpen,
}: {
  card: TCard
  onOpen: (id: string) => void
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: { type: "card", listId: card.listId, cardId: card.id },
  })

  const labels = useApp((s) => s.labels)
  const members = useApp((s) => s.members)

  const cardLabels = card.labels.map((id) => labels.find((l) => l.id === id)).filter(Boolean)
  const cardMembers = card.assignees.map((id) => members.find((m) => m.id === id)).filter(Boolean) as typeof members

  const checklistDone = card.checklist.filter((i) => i.done).length
  const checklistTotal = card.checklist.length
  const due = dueLabel(card.due)

  return (
    <article
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      {...attributes}
      {...listeners}
      onClick={(e) => {
        // Avoid opening when ending a drag
        if (isDragging) return
        e.stopPropagation()
        onOpen(card.id)
      }}
      className={cn(
        "group/card relative flex cursor-grab flex-col gap-2 rounded-xl border border-border/70 bg-background p-3 text-left text-sm shadow-[0_1px_0_0_rgb(0_0_0/0.02)] transition-all hover:-translate-y-0.5 hover:shadow-md active:cursor-grabbing",
        isDragging && "opacity-40 ring-2 ring-primary/50",
        card.done && "opacity-80",
      )}
    >
      {card.cover && (
        <span
          aria-hidden
          className="-mx-3 -mt-3 mb-1 block h-2 rounded-t-xl"
          style={{ background: card.cover }}
        />
      )}

      {cardLabels.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {cardLabels.map((l) => (
            <span
              key={l!.id}
              className="inline-flex h-5 items-center rounded px-1.5 text-[10px] font-medium uppercase tracking-wide text-foreground"
              style={{ background: `color-mix(in oklch, ${l!.color} 20%, transparent)`, color: l!.color }}
            >
              {l!.name}
            </span>
          ))}
        </div>
      )}

      <h3
        className={cn(
          "font-medium leading-snug text-foreground",
          card.done && "line-through decoration-muted-foreground/60",
        )}
      >
        {card.title}
      </h3>

      {card.description && (
        <p className="line-clamp-2 text-xs text-muted-foreground">{card.description}</p>
      )}

      <div className="mt-1 flex items-center gap-3 text-[11px] text-muted-foreground">
        {due && (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5",
              due.tone === "danger" && "bg-destructive/10 text-destructive",
              due.tone === "warn" && "bg-amber-500/10 text-amber-600",
              due.tone === "neutral" && "bg-secondary text-foreground/80",
            )}
          >
            <Clock className="h-3 w-3" /> {due.text}
          </span>
        )}
        {checklistTotal > 0 && (
          <span
            className={cn(
              "inline-flex items-center gap-1",
              checklistDone === checklistTotal && "text-emerald-600",
            )}
          >
            <CheckSquare className="h-3 w-3" /> {checklistDone}/{checklistTotal}
          </span>
        )}
        {card.comments.length > 0 && (
          <span className="inline-flex items-center gap-1">
            <MessageSquare className="h-3 w-3" /> {card.comments.length}
          </span>
        )}
        {card.attachments > 0 && (
          <span className="inline-flex items-center gap-1">
            <Paperclip className="h-3 w-3" /> {card.attachments}
          </span>
        )}

        <span className="ml-auto">
          {cardMembers.length > 0 && <AvatarStack members={cardMembers} max={3} size={20} />}
        </span>
      </div>
    </article>
  )
}
