import { motion } from "motion/react"
import { ArrowDown } from "lucide-react"
import { ArtPiece } from "@/components/ArtPiece"
import { DiscordButton } from "@/components/common"
import { Button } from "@/components/ui/button"
import { site, works } from "@/data/content"

const ease = [0.22, 1, 0.36, 1] as const

const stack = [
  { work: works[1], className: "left-[4%] top-[12%] w-[46%] -rotate-8", float: 10, delay: 0.35 },
  { work: works[0], className: "left-[30%] top-0 z-10 w-[48%] rotate-3", float: -12, delay: 0.5 },
  { work: works[2], className: "right-[2%] top-[34%] w-[40%] rotate-10", float: 8, delay: 0.65 },
]

export function Hero() {
  return (
    <section id="topo" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* fundo: brilhos e grade */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 size-[36rem] rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute top-20 -right-40 size-[32rem] rounded-full bg-violet/30 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 size-[24rem] rounded-full bg-accent/10 blur-[100px]" />
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {site.availability}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="text-[clamp(3rem,8vw,6.25rem)] leading-[0.92] font-extrabold tracking-[-0.035em] text-balance"
          >
            {site.hero.titleStart}{" "}
            <span className="font-serif font-normal tracking-normal text-gradient italic">{site.hero.titleAccent}</span>{" "}
            {site.hero.titleEnd}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="mt-7 max-w-xl text-lg text-pretty text-muted-foreground sm:text-xl"
          >
            {site.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <DiscordButton />
            <Button asChild variant="ghost" className="h-12 rounded-full px-5 text-base text-muted-foreground hover:text-foreground">
              <a href="#portfolio">
                Ver portfólio <ArrowDown className="size-4" />
              </a>
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-10 text-sm text-muted-foreground"
          >
            <span className="font-semibold text-foreground">{site.brand}</span> · por {site.artistNickname}
          </motion.p>
        </div>

        {/* pilha de artes flutuando */}
        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          {stack.map(({ work, className, float, delay }) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, delay, ease }}
              className={`absolute ${className}`}
            >
              <motion.div
                animate={{ y: [0, float, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="aspect-[4/5] overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-black/50 ring-1 ring-black/20"
              >
                <ArtPiece variant={work.variant} palette={work.palette} seed={work.seed} image={work.image} alt={work.title} />
              </motion.div>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1, ease }}
            className="absolute bottom-[6%] left-[8%] z-20 rounded-2xl border border-white/10 bg-background/80 px-4 py-3 shadow-xl backdrop-blur-xl"
          >
            <p className="text-xs text-muted-foreground">Full body anime</p>
            <p className="font-heading text-2xl font-bold">
              R$ 60<span className="text-primary">.</span>
            </p>
            <p className="text-xs text-muted-foreground">3 alterações grátis</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
