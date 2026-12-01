import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Maximize2 } from "lucide-react"
import { ArtPiece } from "@/components/ArtPiece"
import { DiscordButton, InstagramButton, Reveal, SectionHeading } from "@/components/common"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { works, type Work } from "@/data/content"
import { cn } from "@/lib/utils"

const ALL = "Todos"

const shapeClass: Record<NonNullable<Work["shape"]>, string> = {
  tall: "aspect-[4/5]",
  square: "aspect-square",
  wide: "aspect-[4/3]",
}

export function Portfolio() {
  const categories = useMemo(() => [ALL, ...new Set(works.map((w) => w.category))], [])
  const [filter, setFilter] = useState(ALL)
  const [selected, setSelected] = useState<Work | null>(null)

  const visible = filter === ALL ? works : works.filter((w) => w.category === filter)

  return (
    <section id="portfolio" className="relative scroll-mt-24 py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute top-1/3 left-1/2 -z-10 size-[min(40rem,100vw)] -translate-x-1/2 rounded-full bg-violet/15 blur-[140px]" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Portfólio"
          title="Alguns trabalhos"
          accent="recentes"
          description="Clique numa arte para ver os detalhes. Gostou de algum estilo? É só pedir algo parecido."
        />
        <Reveal delay={0.1} className="-mx-4 mt-10 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList className="h-11! gap-1 rounded-full border border-white/10 bg-white/5 p-1">
              {categories.map((c) => (
                <TabsTrigger
                  key={c}
                  value={c}
                  className="h-full flex-none rounded-full px-4 text-sm data-[state=active]:bg-primary! data-[state=active]:text-primary-foreground!"
                >
                  {c}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </Reveal>

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {visible.map((work, i) => (
              <motion.button
                key={work.id}
                type="button"
                onClick={() => setSelected(work)}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-3xl border border-white/10 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring"
                aria-label={`Ver detalhes: ${work.title}`}
              >
                <div className={cn("overflow-hidden", shapeClass[work.shape ?? "square"])}>
                  <ArtPiece
                    variant={work.variant}
                    palette={work.palette}
                    seed={work.seed}
                    image={work.image}
                    className="transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-5 opacity-90 transition-opacity duration-500 group-hover:opacity-100">
                  <Badge className="mb-2 w-fit rounded-full bg-white/15 text-white backdrop-blur">{work.category}</Badge>
                  <p className="font-heading text-xl font-bold text-white">{work.title}</p>
                </div>
                <span className="absolute top-4 right-4 grid size-10 translate-y-2 place-items-center rounded-full bg-white text-neutral-950 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <Maximize2 className="size-4" />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <Reveal className="mt-8 flex flex-col items-center gap-4 text-center">
          <p className="text-muted-foreground">Quer ver mais trabalhos? O portfólio completo fica no Instagram.</p>
          <InstagramButton>Ver portfólio no Instagram</InstagramButton>
        </Reveal>
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[92vh] gap-0 overflow-y-auto border-white/10 p-0 sm:max-w-4xl">
          {selected && (
            <div className="grid md:grid-cols-[1.25fr_1fr]">
              <div className="aspect-square md:aspect-auto md:min-h-[480px]">
                <ArtPiece
                  variant={selected.variant}
                  palette={selected.palette}
                  seed={selected.seed}
                  image={selected.image}
                  alt={selected.title}
                />
              </div>
              <div className="flex flex-col p-6 sm:p-8">
                <Badge variant="outline" className="mb-4 w-fit rounded-full border-primary/40 text-primary">
                  {selected.category}
                </Badge>
                <DialogTitle className="font-heading text-3xl font-bold tracking-tight">{selected.title}</DialogTitle>
                <DialogDescription className="mt-3 text-base leading-relaxed">{selected.description}</DialogDescription>
                <div className="mt-auto pt-8">
                  <p className="mb-3 text-sm text-muted-foreground">Quer algo nesse estilo?</p>
                  <DiscordButton className="w-full">Quero um assim</DiscordButton>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
