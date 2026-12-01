import { Reveal, SectionHeading } from "@/components/common"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { site } from "@/data/content"

export function Faq() {
  return (
    <section id="faq" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          eyebrow="Dúvidas"
          title="Perguntas"
          accent="frequentes"
          description="Não achou o que procurava? Me chama no Discord que eu respondo rapidinho."
        />
        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {site.faq.map((item, i) => (
              <AccordionItem key={item.q} value={`item-${i}`} className="border-white/10">
                <AccordionTrigger className="py-6 text-left text-lg font-semibold hover:no-underline">{item.q}</AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
