import { ArtPiece } from "@/components/ArtPiece"
import { DiscordButton, Reveal } from "@/components/common"
import { site } from "@/data/content"

export function FinalCta() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary via-violet to-[oklch(0.45_0.2_270)] px-6 py-20 text-center sm:px-12 sm:py-28">
          <div aria-hidden className="absolute -top-16 -left-16 -z-10 size-56 rotate-12 overflow-hidden rounded-[2rem] opacity-40 sm:size-72">
            <ArtPiece variant="bloom" palette={0} seed={5} />
          </div>
          <div aria-hidden className="absolute -right-12 -bottom-20 -z-10 size-56 -rotate-12 overflow-hidden rounded-[2rem] opacity-40 sm:size-80">
            <ArtPiece variant="orbit" palette={1} seed={9} />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-40" />

          <p className="text-sm font-semibold tracking-[0.2em] text-white/80 uppercase">{site.availability}</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] font-extrabold tracking-tight text-balance text-white">
            Bora tirar sua ideia <span className="font-serif font-normal italic">do papel?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/85">
            Me conta o que você imagina! Ficou com alguma dúvida ou quer um orçamento? Me chama no Discord, estarei no aguardo.
          </p>
          <div className="mt-10 flex justify-center">
            <DiscordButton variant="light" className="h-14 px-8 text-lg">Me chama no Discord</DiscordButton>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
