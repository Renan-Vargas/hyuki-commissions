import { useEffect, useState } from "react"
import { Sparkle } from "lucide-react"
import { DiscordButton } from "@/components/common"
import { site } from "@/data/content"
import { cn } from "@/lib/utils"

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#processo", label: "Como funciona" },
  { href: "#valores", label: "Valores" },
  { href: "#faq", label: "Dúvidas" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border px-4 py-2 transition-all duration-500 sm:px-5",
          scrolled ? "border-white/10 bg-background/70 shadow-2xl shadow-black/30 backdrop-blur-xl" : "border-transparent",
        )}
      >
        <a href="#topo" className="group flex items-center gap-2 font-heading text-lg font-bold tracking-tight">
          <Sparkle className="size-5 fill-primary text-primary transition-transform duration-500 group-hover:rotate-90" />
          {site.artistName}
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <DiscordButton size="md">Orçamento</DiscordButton>
      </nav>
    </header>
  )
}
