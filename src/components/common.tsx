import type { ReactNode } from "react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { site } from "@/data/content"
import { cn } from "@/lib/utils"

/** Faz o conteúdo surgir suavemente quando entra na tela */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("size-5", className)}>
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
    </svg>
  )
}

/** Botão principal: leva para o Discord do artista */
export function DiscordButton({
  children = "Pedir orçamento no Discord",
  variant = "primary",
  size = "lg",
  className,
}: {
  children?: ReactNode
  variant?: "primary" | "light" | "outline"
  size?: "md" | "lg"
  className?: string
}) {
  return (
    <Button
      asChild
      className={cn(
        "rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5",
        size === "lg" ? "h-12 gap-2.5 px-6 text-base" : "h-10 gap-2 px-4 text-sm",
        variant === "primary" &&
          "bg-primary text-primary-foreground shadow-[0_10px_40px_-10px_var(--primary)] hover:bg-primary hover:shadow-[0_14px_50px_-8px_var(--primary)]",
        variant === "light" && "bg-white text-neutral-950 shadow-xl hover:bg-white/90",
        variant === "outline" && "border border-white/15 bg-white/5 text-foreground backdrop-blur hover:bg-white/10",
        className,
      )}
    >
      <a href={site.discordUrl} target="_blank" rel="noopener noreferrer">
        <DiscordIcon className={size === "lg" ? "size-5" : "size-4"} />
        {children}
      </a>
    </Button>
  )
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={cn("size-5", className)}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** Botão secundário: abre o Instagram (portfólio de divulgação) */
export function InstagramButton({
  children = "Ver mais no Instagram",
  className,
}: {
  children?: ReactNode
  className?: string
}) {
  return (
    <Button
      asChild
      className={cn(
        "h-12 gap-2.5 rounded-full border border-white/15 bg-white/5 px-6 text-base font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10",
        className,
      )}
    >
      <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
        <InstagramIcon />
        {children}
      </a>
    </Button>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  className,
}: {
  eyebrow: string
  title: string
  accent?: string
  description?: string
  align?: "left" | "center"
  className?: string
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary uppercase")}>
        <span className="size-1.5 rounded-full bg-primary" />
        {eyebrow}
      </p>
      <h2 className="text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
        {title} {accent && <span className="font-serif font-normal text-gradient italic">{accent}</span>}
      </h2>
      {description && <p className="mt-5 text-lg text-pretty text-muted-foreground">{description}</p>}
    </Reveal>
  )
}
