import { cn } from "@/lib/utils"
import type { Member } from "@/lib/app-store"

export function MemberAvatar({
  member,
  size = 24,
  className,
  showStatus = false,
  ring = false,
}: {
  member: Member
  size?: number
  className?: string
  showStatus?: boolean
  ring?: boolean
}) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full font-medium text-white shadow-sm",
        ring && "ring-2 ring-background",
        className,
      )}
      style={{
        width: size,
        height: size,
        background: member.color,
        fontSize: Math.max(10, Math.floor(size * 0.4)),
      }}
      title={member.name}
    >
      {member.initials}
      {showStatus && (
        <span
          className={cn(
            "absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-background",
            member.online ? "bg-emerald-500" : "bg-zinc-400",
          )}
        />
      )}
    </span>
  )
}

export function AvatarStack({
  members,
  max = 4,
  size = 24,
}: {
  members: Member[]
  max?: number
  size?: number
}) {
  const visible = members.slice(0, max)
  const overflow = members.length - visible.length
  return (
    <div className="flex -space-x-1.5">
      {visible.map((m) => (
        <MemberAvatar key={m.id} member={m} size={size} ring />
      ))}
      {overflow > 0 && (
        <span
          className="inline-flex items-center justify-center rounded-full bg-secondary text-xs font-medium text-muted-foreground ring-2 ring-background"
          style={{ width: size, height: size, fontSize: Math.max(10, Math.floor(size * 0.38)) }}
        >
          +{overflow}
        </span>
      )}
    </div>
  )
}
