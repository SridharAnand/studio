"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Library, Plus, Search, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { userPlaylists } from "@/lib/data"
import { Separator } from "./ui/separator"

export function SidebarNav() {
  const pathname = usePathname()

  const navLinks = [
    { name: "Home", href: "/home", icon: Home },
    { name: "Search", href: "/search", icon: Search },
    { name: "Your Library", href: "/collection", icon: Library },
    { name: "AI Playlists", href: "/playlist-generator", icon: Sparkles },
  ]

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-72 flex-col bg-card">
      <div className="flex h-full flex-col gap-y-4 px-3 py-4">
        <div className="px-3 py-2">
          <Link href="/home" className="flex items-center space-x-2 text-primary-foreground">
            <Logo className="h-8 w-8 text-primary" />
            <h1 className="font-headline text-2xl font-bold">MelodyMind</h1>
          </Link>
        </div>

        <div className="space-y-1 px-3 py-2">
          {navLinks.map((link) => (
            <Button
              key={link.name}
              variant={pathname === link.href ? "secondary" : "ghost"}
              className="w-full justify-start"
              asChild
            >
              <Link href={link.href}>
                <link.icon className="mr-2 h-4 w-4" />
                {link.name}
              </Link>
            </Button>
          ))}
        </div>

        <div className="flex-1 space-y-2 px-3 py-2">
          <Button variant="ghost" className="w-full justify-start">
            <Plus className="mr-2 h-4 w-4" />
            Create Playlist
          </Button>
          <Separator className="bg-border/50" />
          <div className="flex h-full flex-col overflow-y-auto">
            {userPlaylists.map((playlist) => (
              <Button
                key={playlist.name}
                variant="ghost"
                className="w-full justify-start text-muted-foreground"
              >
                {playlist.name}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
