import type { Metadata } from "next"
import { AppSidebar } from "@/components/app/app-sidebar"
import { AppTopbar } from "@/components/app/app-topbar"
import { CommandPaletteProvider } from "@/components/app/command-palette"

export const metadata: Metadata = {
  title: "Stacka — Workspace",
  description: "Your boards, your team, in one calm place.",
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <CommandPaletteProvider>
      <div className="flex h-svh overflow-hidden bg-background">
        <div className="hidden md:block">
          <AppSidebar />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <AppTopbar />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </CommandPaletteProvider>
  )
}
