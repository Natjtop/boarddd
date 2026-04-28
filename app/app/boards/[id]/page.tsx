"use client"

import * as React from "react"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { motion } from "motion/react"
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from "@dnd-kit/core"
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable"
import { ArrowLeft, Filter, Plus, Settings2, Star, X } from "lucide-react"
import { useApp } from "@/lib/app-store"
import type { Card as TCard } from "@/lib/app-store"
import { KanbanList } from "@/components/app/kanban/list"
import { KanbanCard } from "@/components/app/kanban/card"
import { CardDetail } from "@/components/app/kanban/card-detail"
import { AvatarStack } from "@/components/app/avatar"
import { cn } from "@/lib/utils"

export default function BoardPage() {
  const params = useParams<{ id: string }>()
  const search = useSearchParams()
  const router = useRouter()
  const id = params?.id

  const board = useApp((s) => s.boards.find((b) => b.id === id))
  const lists = useApp((s) => s.lists)
  const cards = useApp((s) => s.cards)
  const members = useApp((s) => s.members)
  const labels = useApp((s) => s.labels)
  const moveCard = useApp((s) => s.moveCard)
  const toggleStar = useApp((s) => s.toggleStar)
  const addList = useApp((s) => s.addList)

  const [activeId, setActiveId] = React.useState<string | null>(null)
  const [openCardId, setOpenCardId] = React.useState<string | null>(null)
  const [filterLabel, setFilterLabel] = React.useState<string | null>(null)
  const [addingList, setAddingList] = React.useState(false)
  const [newListTitle, setNewListTitle] = React.useState("")

  // Open card from query string
  React.useEffect(() => {
    const cardParam = search?.get("card")
    if (cardParam) setOpenCardId(cardParam)
  }, [search])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  if (!board) {
    return (
      <div className="mx-auto flex w-full max-w-md flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-foreground">Board not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The board you&apos;re looking for might have been moved or archived.
        </p>
        <Link
          href="/app/boards"
          className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-2 text-sm font-medium text-background hover:opacity-90"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to boards
        </Link>
      </div>
    )
  }

  const boardLists = React.useMemo(
    () =>
      lists
        .filter((l) => board.listIds.includes(l.id))
        .sort((a, b) => board.listIds.indexOf(a.id) - board.listIds.indexOf(b.id)),
    [lists, board],
  )

  const cardsByList = Object.fromEntries(
    boardLists.map((l) => [
      l.id,
      l.cardIds
        .map((cid) => cards.find((c) => c.id === cid))
        .filter(Boolean) as TCard[],
    ]),
  ) as Record<string, TCard[]>

  // Apply filter
  const filteredCardsByList = filterLabel
    ? Object.fromEntries(
        Object.entries(cardsByList).map(([lid, list]) => [
          lid,
          list.filter((c) => c.labels.includes(filterLabel)),
        ]),
      )
    : cardsByList

  const findContainerOf = (id: string) => {
    if (boardLists.some((l) => l.id === id)) return id
    return boardLists.find((l) => l.cardIds.includes(id))?.id
  }

  const handleDragStart = (e: DragStartEvent) => {
    setActiveId(String(e.active.id))
  }

  const handleDragOver = (e: DragOverEvent) => {
    const { active, over } = e
    if (!over) return
    const activeContainer = findContainerOf(String(active.id))
    const overContainer = findContainerOf(String(over.id))
    if (!activeContainer || !overContainer) return
    if (activeContainer === overContainer) return
    // Move card to overContainer at end (or before over.id if it's a card)
    const overList = filteredCardsByList[overContainer] ?? []
    const isOverACard = overList.some((c) => c.id === String(over.id))
    const targetIndex = isOverACard
      ? overList.findIndex((c) => c.id === String(over.id))
      : overList.length
    moveCard(String(active.id), overContainer, targetIndex)
  }

  const handleDragEnd = (e: DragEndEvent) => {
    setActiveId(null)
    const { active, over } = e
    if (!over) return
    const activeContainer = findContainerOf(String(active.id))
    const overContainer = findContainerOf(String(over.id))
    if (!activeContainer || !overContainer) return
    const overList = filteredCardsByList[overContainer] ?? []
    const isOverACard = overList.some((c) => c.id === String(over.id))
    const targetIndex = isOverACard
      ? overList.findIndex((c) => c.id === String(over.id))
      : overList.length
    moveCard(String(active.id), overContainer, targetIndex)
  }

  const handleAddList = () => {
    if (!newListTitle.trim()) {
      setAddingList(false)
      return
    }
    addList(board.id, newListTitle.trim())
    setNewListTitle("")
    setAddingList(false)
  }

  const handleOpenCard = (cardId: string) => {
    setOpenCardId(cardId)
    const u = new URL(window.location.href)
    u.searchParams.set("card", cardId)
    router.replace(u.pathname + u.search, { scroll: false })
  }

  const handleCloseCard = () => {
    setOpenCardId(null)
    const u = new URL(window.location.href)
    u.searchParams.delete("card")
    router.replace(u.pathname + (u.search || ""), { scroll: false })
  }

  const boardMembers = members.filter((m) => board.memberIds.includes(m.id))
  const activeCard = activeId ? cards.find((c) => c.id === activeId) : null

  return (
    <div
      className="flex h-full min-h-full flex-col"
      style={{ background: board.background }}
    >
      {/* Board header */}
      <header className="border-b border-foreground/5 bg-background/80 px-3 py-3 backdrop-blur-md sm:px-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-2 sm:gap-3">
          <button
            type="button"
            onClick={() => toggleStar(board.id)}
            aria-label={board.starred ? "Unstar" : "Star"}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Star
              className={cn("h-4 w-4", board.starred && "fill-primary text-primary")}
            />
          </button>
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold text-foreground sm:text-lg">
              {board.name}
            </h1>
            <p className="truncate text-[11px] text-muted-foreground">
              {board.description}
            </p>
          </div>

          <div className="ml-auto flex items-center gap-2">
            {/* Label filter */}
            <div className="hidden items-center gap-1 rounded-lg border border-border/70 bg-background p-1 sm:flex">
              <button
                type="button"
                onClick={() => setFilterLabel(null)}
                className={cn(
                  "rounded-md px-2 py-1 text-[11px] font-medium transition-colors",
                  filterLabel === null
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                All
              </button>
              {labels.slice(0, 5).map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setFilterLabel(filterLabel === l.id ? null : l.id)}
                  className={cn(
                    "rounded-md px-2 py-1 text-[11px] font-medium transition-colors",
                    filterLabel === l.id
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  style={
                    filterLabel === l.id
                      ? {
                          background: `color-mix(in oklch, ${l.color} 22%, transparent)`,
                          color: l.color,
                        }
                      : undefined
                  }
                >
                  {l.name}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="flex h-8 items-center gap-1.5 rounded-lg border border-border/70 bg-background px-2.5 text-xs font-medium text-foreground/80 hover:bg-secondary sm:hidden"
              onClick={() => setFilterLabel(null)}
            >
              <Filter className="h-3.5 w-3.5" /> Filter
            </button>

            <AvatarStack members={boardMembers} max={4} size={26} />

            <button
              type="button"
              aria-label="Board settings"
              className="flex h-8 items-center gap-1.5 rounded-lg border border-border/70 bg-background px-2 text-xs font-medium text-foreground/80 hover:bg-secondary sm:px-2.5"
            >
              <Settings2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Board settings</span>
            </button>
          </div>
        </div>
      </header>

      {/* Board canvas */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex h-full min-h-0 gap-3 p-3 sm:gap-4 sm:p-4">
            {boardLists.map((list) => (
              <KanbanList
                key={list.id}
                list={list}
                cards={filteredCardsByList[list.id] ?? []}
                onOpenCard={handleOpenCard}
              />
            ))}

            {/* Add list */}
            <div className="w-[300px] shrink-0">
              {addingList ? (
                <div className="rounded-2xl border border-border/70 bg-background p-2 shadow-sm">
                  <input
                    autoFocus
                    value={newListTitle}
                    onChange={(e) => setNewListTitle(e.target.value)}
                    placeholder="Enter list title…"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleAddList()
                      if (e.key === "Escape") {
                        setAddingList(false)
                        setNewListTitle("")
                      }
                    }}
                    className="h-8 w-full rounded-md border border-border bg-background px-2 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/40"
                  />
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleAddList}
                      className="rounded-md bg-foreground px-3 py-1 text-xs font-medium text-background hover:opacity-90"
                    >
                      Add list
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAddingList(false)
                        setNewListTitle("")
                      }}
                      className="flex h-7 w-7 items-center justify-center rounded text-muted-foreground hover:bg-secondary hover:text-foreground"
                      aria-label="Cancel"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <motion.button
                  type="button"
                  onClick={() => setAddingList(true)}
                  whileHover={{ y: -1 }}
                  className="flex h-12 w-full items-center gap-2 rounded-2xl border border-dashed border-foreground/20 bg-background/60 px-4 text-sm font-medium text-foreground/80 backdrop-blur-sm transition-colors hover:bg-background"
                >
                  <Plus className="h-4 w-4" /> Add a list
                </motion.button>
              )}
            </div>
          </div>

          <DragOverlay>
            {activeCard ? (
              <div className="rotate-2 opacity-95">
                <KanbanCard card={activeCard} onOpen={() => {}} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {openCardId && <CardDetail cardId={openCardId} onClose={handleCloseCard} />}
    </div>
  )
}
