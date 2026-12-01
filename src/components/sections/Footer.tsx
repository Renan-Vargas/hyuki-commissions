import { Sparkle } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { site, socials } from "@/data/content"

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="px-4 pt-8 pb-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <a href="#topo" className="flex items-center gap-2 font-heading text-2xl font-bold">
            <Sparkle className="size-6 fill-primary text-primary" />
            {site.artistName}
          </a>
          <ul className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Separator className="my-8 bg-white/10" />
        <div className="flex flex-col justify-between gap-2 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {year} {site.artistName}. Todas as artes são protegidas por direitos autorais.
          </p>
          <a href={site.footer.creditUrl} className="transition-colors hover:text-foreground">
            {site.footer.credit}
          </a>
        </div>
      </div>
    </footer>
  )
}
