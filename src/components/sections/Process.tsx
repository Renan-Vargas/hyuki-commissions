import { motion } from "motion/react"
import { SectionHeading } from "@/components/common"
import { site } from "@/data/content"

export function Process() {
  return (
    <section id="processo" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Como funciona"
          title="Do primeiro oi à"
          accent="arte final"
          description="Um processo simples e transparente. Você acompanha cada etapa."
          align="center"
        />

        <div className="relative mt-16">
          <div aria-hidden className="absolute top-12 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-primary/0 via-primary/60 to-primary/0 lg:block" />
          <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {site.process.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-3xl border border-white/10 bg-card/60 p-6 backdrop-blur transition-colors duration-500 hover:border-primary/40 hover:bg-card"
              >
                <span className="relative grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-violet font-heading text-lg font-bold text-white shadow-lg shadow-primary/30 transition-transform duration-500 group-hover:-rotate-6">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
