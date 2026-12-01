import { Palette } from "lucide-react"
import { ArtPiece } from "@/components/ArtPiece"
import { DiscordButton, InstagramButton, Reveal } from "@/components/common"
import { Badge } from "@/components/ui/badge"
import { site } from "@/data/content"

export function About() {
  return (
    <section id="sobre" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-primary/40 via-violet/30 to-accent/30 blur-2xl" />
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
            {/* troque por uma foto, avatar ou autorretrato: image="/obras/noir.jpg" */}
            <ArtPiece variant="figure" palette={3} seed={7} alt={`Avatar de ${site.artistNickname}`} />
          </div>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -right-3 -bottom-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-background/85 p-3 pr-5 shadow-xl backdrop-blur-xl transition-transform hover:-translate-y-0.5 sm:-right-8"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-accent text-accent-foreground">
              <Palette className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold">{site.handle}</span>
              <span className="block text-xs text-muted-foreground">{site.role}</span>
            </span>
          </a>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              <span className="size-1.5 rounded-full bg-primary" />
              Sobre
            </p>
            <h2 className="text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
              {site.about.title}
              <span className="text-primary">!</span>
            </h2>
          </Reveal>
          {site.about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="mt-5 text-lg leading-relaxed text-pretty text-muted-foreground">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={0.25}>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-white/10 py-6">
              {site.about.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-heading text-3xl font-bold text-gradient sm:text-4xl">{s.value}</dd>
                  <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.32}>
            <p className="mt-8 mb-3 text-sm font-medium">{site.about.stylesLabel}</p>
            <div className="flex flex-wrap gap-2">
              {site.about.styles.map((t) => (
                <Badge key={t} variant="outline" className="h-7 rounded-full border-white/15 bg-white/5 px-3 text-sm font-normal">
                  {t}
                </Badge>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.4} className="mt-10 flex flex-wrap gap-3">
            <DiscordButton>Me chama no Discord</DiscordButton>
            <InstagramButton />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
