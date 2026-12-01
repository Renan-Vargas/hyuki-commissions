import { Sparkle } from "lucide-react"
import { site } from "@/data/content"

export function Marquee() {
  const items = [...site.marquee, ...site.marquee]
  return (
    <div className="relative -rotate-1 border-y border-white/10 bg-primary py-4 text-primary-foreground">
      <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="flex shrink-0 animate-marquee items-center gap-8 pr-8" aria-label="Serviços">
          {items.map((item, i) => (
            <li key={i} className="flex items-center gap-8 font-heading text-2xl font-bold whitespace-nowrap sm:text-3xl" aria-hidden={i >= site.marquee.length}>
              {item}
              <Sparkle className="size-5 fill-current" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
