import { CalendarClock, QrCode, RefreshCw, Wallet } from "lucide-react"
import { DiscordButton, Reveal, SectionHeading } from "@/components/common"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { site } from "@/data/content"
import { cn } from "@/lib/utils"

const termIcons = [QrCode, Wallet, CalendarClock, RefreshCw]

export function Pricing() {
  return (
    <section id="valores" className="relative scroll-mt-24 py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute right-0 bottom-0 -z-10 size-[30rem] rounded-full bg-primary/15 blur-[140px]" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Valores"
          title="Tabela de"
          accent="preços"
          description="Preços fixos e sem surpresa. Icons e pacotes de emotes são combinados direto comigo no Discord."
          align="center"
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {site.priceGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.1}>
              <div
                className={cn(
                  "h-full rounded-[1.75rem] p-px",
                  gi === 0
                    ? "bg-gradient-to-b from-primary via-violet to-accent shadow-[0_30px_80px_-30px_var(--primary)]"
                    : "bg-white/10",
                )}
              >
                <Card className="h-full gap-0 rounded-[calc(1.75rem-1px)] bg-card py-8 ring-0">
                  <CardHeader className="px-6 sm:px-8">
                    <CardTitle className="font-heading text-2xl font-bold">{group.title}</CardTitle>
                    <CardDescription className="text-base">{group.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-6 px-6 sm:px-8">
                    <ul className="divide-y divide-white/10">
                      {group.items.map((item) => (
                        <li key={item.name} className="flex items-baseline gap-3 py-3.5">
                          <div className="min-w-0">
                            <p className="font-medium">{item.name}</p>
                            {item.note && <p className="text-sm text-muted-foreground">{item.note}</p>}
                          </div>
                          <span aria-hidden className="mb-1.5 flex-1 border-b border-dotted border-white/20" />
                          <span
                            className={cn(
                              "font-heading font-bold whitespace-nowrap",
                              item.price.startsWith("R$") ? "text-xl" : "text-sm text-accent",
                            )}
                          >
                            {item.price}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {site.terms.map((t, i) => {
              const Icon = termIcons[i % termIcons.length]
              return (
                <div key={t.label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-card/60 p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs text-muted-foreground">{t.label}</dt>
                    <dd className="text-sm font-semibold">{t.value}</dd>
                  </div>
                </div>
              )
            })}
          </dl>
        </Reveal>

        <Reveal delay={0.2} className="mt-10 flex justify-center">
          <DiscordButton />
        </Reveal>
      </div>
    </section>
  )
}
