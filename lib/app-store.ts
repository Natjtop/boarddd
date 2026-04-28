"use client"

import { create } from "zustand"

// ---------- Types ----------
export type Member = {
  id: string
  name: string
  handle: string
  email: string
  role: "Owner" | "Admin" | "Member" | "Guest"
  initials: string
  color: string
  online: boolean
}

export type Label = { id: string; name: string; color: string }

export type ChecklistItem = { id: string; text: string; done: boolean }

export type Comment = {
  id: string
  authorId: string
  body: string
  createdAt: string
}

export type Activity = {
  id: string
  actorId: string
  type: "moved" | "created" | "commented" | "completed" | "assigned" | "due"
  body: string
  boardId?: string
  cardId?: string
  createdAt: string
}

export type Notification = {
  id: string
  type: "mention" | "assigned" | "due" | "comment" | "invite"
  actorId: string
  body: string
  href: string
  createdAt: string
  read: boolean
}

export type Card = {
  id: string
  listId: string
  boardId: string
  title: string
  description?: string
  labels: string[] // label ids
  assignees: string[] // member ids
  due?: string
  done?: boolean
  cover?: string // tailwind color token
  checklist: ChecklistItem[]
  comments: Comment[]
  attachments: number
  createdAt: string
}

export type List = {
  id: string
  boardId: string
  title: string
  cardIds: string[]
}

export type Board = {
  id: string
  workspaceId: string
  name: string
  description: string
  background: string // CSS gradient or solid
  starred: boolean
  listIds: string[]
  memberIds: string[]
  visibility: "private" | "workspace" | "public"
  updatedAt: string
}

export type Workspace = {
  id: string
  name: string
  slug: string
  plan: "Free" | "Starter" | "Business" | "Enterprise"
  initials: string
}

// ---------- Mock seed ----------
const NOW = Date.now()
const min = 60_000
const hour = 60 * min
const day = 24 * hour

const ago = (ms: number) => new Date(NOW - ms).toISOString()

const members: Member[] = [
  { id: "u_you", name: "You", handle: "you", email: "you@stacka.app", role: "Owner", initials: "YO", color: "oklch(0.7 0.16 47)", online: true },
  { id: "u_amelia", name: "Amelia Park", handle: "amelia", email: "amelia@stacka.app", role: "Admin", initials: "AP", color: "oklch(0.65 0.13 250)", online: true },
  { id: "u_jonas", name: "Jonas Becker", handle: "jonas", email: "jonas@stacka.app", role: "Member", initials: "JB", color: "oklch(0.7 0.14 150)", online: true },
  { id: "u_priya", name: "Priya Shah", handle: "priya", email: "priya@stacka.app", role: "Member", initials: "PS", color: "oklch(0.7 0.15 25)", online: false },
  { id: "u_diego", name: "Diego Vega", handle: "diego", email: "diego@stacka.app", role: "Member", initials: "DV", color: "oklch(0.68 0.14 320)", online: false },
  { id: "u_lina", name: "Lina Sato", handle: "lina", email: "lina@stacka.app", role: "Guest", initials: "LS", color: "oklch(0.72 0.12 200)", online: true },
]

const labels: Label[] = [
  { id: "l_design", name: "Design", color: "oklch(0.72 0.16 47)" },
  { id: "l_eng", name: "Engineering", color: "oklch(0.65 0.13 250)" },
  { id: "l_research", name: "Research", color: "oklch(0.7 0.14 150)" },
  { id: "l_bug", name: "Bug", color: "oklch(0.66 0.18 25)" },
  { id: "l_priority", name: "P0", color: "oklch(0.55 0.18 25)" },
  { id: "l_marketing", name: "Marketing", color: "oklch(0.7 0.13 320)" },
  { id: "l_ops", name: "Ops", color: "oklch(0.65 0.05 260)" },
]

const workspaces: Workspace[] = [
  { id: "w_north", name: "Northwind Studio", slug: "northwind", plan: "Business", initials: "NS" },
  { id: "w_solo", name: "Personal", slug: "personal", plan: "Free", initials: "PR" },
]

const cards: Card[] = [
  // Product launch board lists
  // Backlog
  { id: "c_1", listId: "li_backlog", boardId: "b_launch", title: "Audit competitor onboarding flows", labels: ["l_research"], assignees: ["u_priya"], checklist: [{ id: "ci1", text: "Linear", done: true }, { id: "ci2", text: "Height", done: true }, { id: "ci3", text: "Notion Projects", done: false }], comments: [], attachments: 2, createdAt: ago(3 * day) },
  { id: "c_2", listId: "li_backlog", boardId: "b_launch", title: "Define ICP for v2 marketing site", description: "Segments: PMs, Eng managers, founders.", labels: ["l_marketing", "l_research"], assignees: ["u_amelia"], checklist: [], comments: [], attachments: 0, createdAt: ago(2 * day) },
  { id: "c_3", listId: "li_backlog", boardId: "b_launch", title: "Pricing page A/B test brief", labels: ["l_marketing"], assignees: ["u_amelia", "u_you"], checklist: [], comments: [], attachments: 1, createdAt: ago(2 * day) },

  // Up next
  { id: "c_4", listId: "li_next", boardId: "b_launch", title: "Press kit assets", labels: ["l_design"], assignees: ["u_diego"], due: ago(-2 * day), checklist: [{ id: "ci4", text: "Logos", done: true }, { id: "ci5", text: "OG images", done: false }], comments: [], attachments: 4, createdAt: ago(2 * day) },
  { id: "c_5", listId: "li_next", boardId: "b_launch", title: "Customer story: Atlas Robotics", description: "Schedule shoot in Berlin.", labels: ["l_marketing"], assignees: ["u_jonas"], cover: "oklch(0.92 0.04 250)", checklist: [], comments: [{ id: "cm1", authorId: "u_amelia", body: "Drafting outline now.", createdAt: ago(4 * hour) }], attachments: 0, createdAt: ago(1 * day) },

  // In progress
  { id: "c_6", listId: "li_progress", boardId: "b_launch", title: "Hero: animated kanban demo", description: "Spring-physics drag, AI summary skeleton.", labels: ["l_design", "l_eng"], assignees: ["u_you", "u_jonas"], due: ago(-1 * day), checklist: [{ id: "ci6", text: "Motion primitives", done: true }, { id: "ci7", text: "Reduced motion", done: true }, { id: "ci8", text: "Mobile lockup", done: false }], comments: [{ id: "cm2", authorId: "u_jonas", body: "Pushed cleanup PR.", createdAt: ago(40 * min) }], attachments: 3, cover: "oklch(0.92 0.06 47)", createdAt: ago(18 * hour) },
  { id: "c_7", listId: "li_progress", boardId: "b_launch", title: "Pricing matrix component", labels: ["l_eng"], assignees: ["u_priya"], checklist: [], comments: [], attachments: 1, createdAt: ago(8 * hour) },

  // In review
  { id: "c_8", listId: "li_review", boardId: "b_launch", title: "Changelog entry: v4.2", labels: ["l_marketing"], assignees: ["u_amelia"], checklist: [], comments: [], attachments: 0, createdAt: ago(6 * hour) },
  { id: "c_9", listId: "li_review", boardId: "b_launch", title: "Bug: avatar overflow on /customers", labels: ["l_bug", "l_priority"], assignees: ["u_diego"], due: ago(-12 * hour), checklist: [], comments: [], attachments: 0, createdAt: ago(5 * hour) },

  // Shipped
  { id: "c_10", listId: "li_shipped", boardId: "b_launch", title: "Floating navbar", labels: ["l_design", "l_eng"], assignees: ["u_you"], done: true, checklist: [], comments: [], attachments: 0, createdAt: ago(2 * hour) },
  { id: "c_11", listId: "li_shipped", boardId: "b_launch", title: "Marketing site IA", labels: ["l_design"], assignees: ["u_amelia"], done: true, checklist: [], comments: [], attachments: 0, createdAt: ago(1 * day) },
]

const lists: List[] = [
  { id: "li_backlog", boardId: "b_launch", title: "Backlog", cardIds: ["c_1", "c_2", "c_3"] },
  { id: "li_next", boardId: "b_launch", title: "Up Next", cardIds: ["c_4", "c_5"] },
  { id: "li_progress", boardId: "b_launch", title: "In Progress", cardIds: ["c_6", "c_7"] },
  { id: "li_review", boardId: "b_launch", title: "In Review", cardIds: ["c_8", "c_9"] },
  { id: "li_shipped", boardId: "b_launch", title: "Shipped", cardIds: ["c_10", "c_11"] },
]

const boards: Board[] = [
  {
    id: "b_launch",
    workspaceId: "w_north",
    name: "Product Launch",
    description: "Cross-team kanban for the v4 launch.",
    background: "linear-gradient(135deg, oklch(0.92 0.06 47) 0%, oklch(0.94 0.04 90) 100%)",
    starred: true,
    listIds: ["li_backlog", "li_next", "li_progress", "li_review", "li_shipped"],
    memberIds: ["u_you", "u_amelia", "u_jonas", "u_priya", "u_diego"],
    visibility: "workspace",
    updatedAt: ago(20 * min),
  },
  {
    id: "b_design",
    workspaceId: "w_north",
    name: "Design System",
    description: "Tokens, components, motion guidelines.",
    background: "linear-gradient(135deg, oklch(0.93 0.05 250) 0%, oklch(0.95 0.03 200) 100%)",
    starred: true,
    listIds: [],
    memberIds: ["u_you", "u_amelia", "u_diego"],
    visibility: "workspace",
    updatedAt: ago(3 * hour),
  },
  {
    id: "b_growth",
    workspaceId: "w_north",
    name: "Growth Experiments",
    description: "A/B tests, lifecycle, content velocity.",
    background: "linear-gradient(135deg, oklch(0.93 0.05 150) 0%, oklch(0.96 0.03 110) 100%)",
    starred: false,
    listIds: [],
    memberIds: ["u_you", "u_amelia", "u_jonas"],
    visibility: "workspace",
    updatedAt: ago(1 * day),
  },
  {
    id: "b_hiring",
    workspaceId: "w_north",
    name: "Hiring",
    description: "Pipeline for Q2 roles.",
    background: "linear-gradient(135deg, oklch(0.93 0.04 320) 0%, oklch(0.95 0.03 30) 100%)",
    starred: false,
    listIds: [],
    memberIds: ["u_you", "u_priya"],
    visibility: "private",
    updatedAt: ago(2 * day),
  },
  {
    id: "b_personal",
    workspaceId: "w_solo",
    name: "Personal Goals",
    description: "Reading, fitness, side projects.",
    background: "linear-gradient(135deg, oklch(0.94 0.03 60) 0%, oklch(0.96 0.02 20) 100%)",
    starred: false,
    listIds: [],
    memberIds: ["u_you"],
    visibility: "private",
    updatedAt: ago(4 * day),
  },
]

const activities: Activity[] = [
  { id: "a_1", actorId: "u_jonas", type: "moved", body: "moved Hero: animated kanban demo to In Progress", boardId: "b_launch", cardId: "c_6", createdAt: ago(40 * min) },
  { id: "a_2", actorId: "u_amelia", type: "commented", body: "commented on Customer story: Atlas Robotics", boardId: "b_launch", cardId: "c_5", createdAt: ago(4 * hour) },
  { id: "a_3", actorId: "u_priya", type: "created", body: "created Pricing matrix component", boardId: "b_launch", cardId: "c_7", createdAt: ago(8 * hour) },
  { id: "a_4", actorId: "u_you", type: "completed", body: "shipped Floating navbar", boardId: "b_launch", cardId: "c_10", createdAt: ago(2 * hour) },
  { id: "a_5", actorId: "u_diego", type: "assigned", body: "was assigned Bug: avatar overflow", boardId: "b_launch", cardId: "c_9", createdAt: ago(5 * hour) },
]

const notifications: Notification[] = [
  { id: "n_1", type: "mention", actorId: "u_amelia", body: "mentioned you on Customer story: Atlas Robotics", href: "/app/boards/b_launch?card=c_5", createdAt: ago(30 * min), read: false },
  { id: "n_2", type: "assigned", actorId: "u_jonas", body: "assigned you Hero: animated kanban demo", href: "/app/boards/b_launch?card=c_6", createdAt: ago(2 * hour), read: false },
  { id: "n_3", type: "due", actorId: "u_you", body: "Bug: avatar overflow is overdue", href: "/app/boards/b_launch?card=c_9", createdAt: ago(12 * hour), read: false },
  { id: "n_4", type: "comment", actorId: "u_priya", body: "replied on Pricing matrix component", href: "/app/boards/b_launch?card=c_7", createdAt: ago(1 * day), read: true },
  { id: "n_5", type: "invite", actorId: "u_amelia", body: "invited you to Design System", href: "/app/boards/b_design", createdAt: ago(2 * day), read: true },
]

// ---------- Store ----------
type State = {
  currentWorkspaceId: string
  workspaces: Workspace[]
  members: Member[]
  labels: Label[]
  boards: Board[]
  lists: List[]
  cards: Card[]
  activities: Activity[]
  notifications: Notification[]
}

type Actions = {
  setCurrentWorkspace: (id: string) => void
  toggleStar: (boardId: string) => void
  createBoard: (name: string, background?: string) => Board
  renameList: (listId: string, title: string) => void
  addList: (boardId: string, title: string) => void
  removeList: (listId: string) => void
  addCard: (listId: string, title: string) => Card
  updateCard: (cardId: string, patch: Partial<Card>) => void
  removeCard: (cardId: string) => void
  moveCard: (cardId: string, toListId: string, toIndex: number) => void
  toggleChecklistItem: (cardId: string, itemId: string) => void
  addChecklistItem: (cardId: string, text: string) => void
  addComment: (cardId: string, body: string) => void
  markAllNotificationsRead: () => void
  toggleNotificationRead: (id: string) => void
}

export const useApp = create<State & Actions>((set, get) => ({
  currentWorkspaceId: workspaces[0].id,
  workspaces,
  members,
  labels,
  boards,
  lists,
  cards,
  activities,
  notifications,

  setCurrentWorkspace: (id) => set({ currentWorkspaceId: id }),

  toggleStar: (boardId) =>
    set((s) => ({
      boards: s.boards.map((b) => (b.id === boardId ? { ...b, starred: !b.starred } : b)),
    })),

  createBoard: (name, background) => {
    const id = `b_${Math.random().toString(36).slice(2, 8)}`
    const board: Board = {
      id,
      workspaceId: get().currentWorkspaceId,
      name,
      description: "",
      background:
        background ?? "linear-gradient(135deg, oklch(0.92 0.06 47) 0%, oklch(0.94 0.04 200) 100%)",
      starred: false,
      listIds: [],
      memberIds: ["u_you"],
      visibility: "workspace",
      updatedAt: new Date().toISOString(),
    }
    // seed 3 lists
    const liIds = ["To do", "In progress", "Done"].map((t) => {
      const lid = `li_${Math.random().toString(36).slice(2, 8)}`
      return { id: lid, title: t }
    })
    set((s) => ({
      boards: [board, ...s.boards],
      lists: [
        ...s.lists,
        ...liIds.map(({ id: lid, title }) => ({ id: lid, boardId: id, title, cardIds: [] })),
      ],
    }))
    set((s) => ({
      boards: s.boards.map((b) =>
        b.id === id ? { ...b, listIds: liIds.map((l) => l.id) } : b,
      ),
    }))
    return board
  },

  renameList: (listId, title) =>
    set((s) => ({ lists: s.lists.map((l) => (l.id === listId ? { ...l, title } : l)) })),

  addList: (boardId, title) => {
    const id = `li_${Math.random().toString(36).slice(2, 8)}`
    set((s) => ({
      lists: [...s.lists, { id, boardId, title, cardIds: [] }],
      boards: s.boards.map((b) =>
        b.id === boardId ? { ...b, listIds: [...b.listIds, id] } : b,
      ),
    }))
  },

  removeList: (listId) =>
    set((s) => {
      const list = s.lists.find((l) => l.id === listId)
      if (!list) return {}
      return {
        lists: s.lists.filter((l) => l.id !== listId),
        cards: s.cards.filter((c) => !list.cardIds.includes(c.id)),
        boards: s.boards.map((b) =>
          b.id === list.boardId ? { ...b, listIds: b.listIds.filter((id) => id !== listId) } : b,
        ),
      }
    }),

  addCard: (listId, title) => {
    const list = get().lists.find((l) => l.id === listId)!
    const id = `c_${Math.random().toString(36).slice(2, 8)}`
    const card: Card = {
      id,
      listId,
      boardId: list.boardId,
      title,
      labels: [],
      assignees: [],
      checklist: [],
      comments: [],
      attachments: 0,
      createdAt: new Date().toISOString(),
    }
    set((s) => ({
      cards: [...s.cards, card],
      lists: s.lists.map((l) =>
        l.id === listId ? { ...l, cardIds: [...l.cardIds, id] } : l,
      ),
    }))
    return card
  },

  updateCard: (cardId, patch) =>
    set((s) => ({ cards: s.cards.map((c) => (c.id === cardId ? { ...c, ...patch } : c)) })),

  removeCard: (cardId) =>
    set((s) => ({
      cards: s.cards.filter((c) => c.id !== cardId),
      lists: s.lists.map((l) => ({ ...l, cardIds: l.cardIds.filter((id) => id !== cardId) })),
    })),

  moveCard: (cardId, toListId, toIndex) =>
    set((s) => {
      const fromList = s.lists.find((l) => l.cardIds.includes(cardId))
      if (!fromList) return {}
      const newLists = s.lists.map((l) => {
        if (l.id === fromList.id && l.id === toListId) {
          const next = l.cardIds.filter((id) => id !== cardId)
          next.splice(toIndex, 0, cardId)
          return { ...l, cardIds: next }
        }
        if (l.id === fromList.id) {
          return { ...l, cardIds: l.cardIds.filter((id) => id !== cardId) }
        }
        if (l.id === toListId) {
          const next = [...l.cardIds]
          next.splice(toIndex, 0, cardId)
          return { ...l, cardIds: next }
        }
        return l
      })
      return {
        lists: newLists,
        cards: s.cards.map((c) => (c.id === cardId ? { ...c, listId: toListId } : c)),
      }
    }),

  toggleChecklistItem: (cardId, itemId) =>
    set((s) => ({
      cards: s.cards.map((c) =>
        c.id === cardId
          ? {
              ...c,
              checklist: c.checklist.map((i) =>
                i.id === itemId ? { ...i, done: !i.done } : i,
              ),
            }
          : c,
      ),
    })),

  addChecklistItem: (cardId, text) =>
    set((s) => ({
      cards: s.cards.map((c) =>
        c.id === cardId
          ? {
              ...c,
              checklist: [
                ...c.checklist,
                { id: `ci_${Math.random().toString(36).slice(2, 8)}`, text, done: false },
              ],
            }
          : c,
      ),
    })),

  addComment: (cardId, body) =>
    set((s) => ({
      cards: s.cards.map((c) =>
        c.id === cardId
          ? {
              ...c,
              comments: [
                ...c.comments,
                {
                  id: `cm_${Math.random().toString(36).slice(2, 8)}`,
                  authorId: "u_you",
                  body,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : c,
      ),
    })),

  markAllNotificationsRead: () =>
    set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),

  toggleNotificationRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) =>
        n.id === id ? { ...n, read: !n.read } : n,
      ),
    })),
}))

// ---------- Selectors ----------
export const selectBoardData = (boardId: string) => (s: State) => {
  const board = s.boards.find((b) => b.id === boardId)
  if (!board) return null
  const boardLists = board.listIds
    .map((id) => s.lists.find((l) => l.id === id)!)
    .filter(Boolean)
  const cardsByList = Object.fromEntries(
    boardLists.map((l) => [
      l.id,
      l.cardIds
        .map((id) => s.cards.find((c) => c.id === id)!)
        .filter(Boolean),
    ]),
  ) as Record<string, Card[]>
  return { board, lists: boardLists, cardsByList }
}

export function timeAgo(iso: string): string {
  const ms = Date.now() - new Date(iso).getTime()
  if (ms < min) return "just now"
  if (ms < hour) return `${Math.floor(ms / min)}m ago`
  if (ms < day) return `${Math.floor(ms / hour)}h ago`
  if (ms < 7 * day) return `${Math.floor(ms / day)}d ago`
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" })
}

export function dueLabel(iso?: string): { text: string; tone: "neutral" | "warn" | "danger" } | null {
  if (!iso) return null
  const ms = new Date(iso).getTime() - Date.now()
  const abs = Math.abs(ms)
  const within = (n: number) => abs < n * day
  if (ms < 0) {
    if (within(1)) return { text: "Overdue", tone: "danger" }
    return { text: `${Math.floor(abs / day)}d overdue`, tone: "danger" }
  }
  if (within(1)) return { text: "Today", tone: "warn" }
  if (within(2)) return { text: "Tomorrow", tone: "warn" }
  if (within(7)) return { text: `${Math.floor(ms / day)}d left`, tone: "neutral" }
  return {
    text: new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
    tone: "neutral",
  }
}
