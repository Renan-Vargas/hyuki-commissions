import { useId, useMemo, type ReactNode } from "react"
import type { ArtVariant } from "@/data/content"
import { cn } from "@/lib/utils"

// [fundo topo, fundo base, cor A, cor B, cor C]
export const PALETTES = [
  ["#2a0845", "#ff2e7e", "#ffb347", "#ff6ec7", "#6a11cb"],
  ["#04041a", "#0b3d91", "#00f5d4", "#9b5de5", "#f15bb5"],
  ["#1b1035", "#3a1c71", "#ffd23f", "#ff5d8f", "#3bceac"],
  ["#020617", "#1e1b4b", "#a5b4fc", "#f0abfc", "#fde68a"],
  ["#1a0a0a", "#7f1d1d", "#fb923c", "#fde047", "#f43f5e"],
  ["#022c22", "#065f46", "#a3e635", "#f472b6", "#fbbf24"],
] as const

function rng(seed: number) {
  let a = seed * 9973
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const sparkle = (x: number, y: number, s: number) =>
  `M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`

interface Props {
  variant: ArtVariant
  palette: number
  seed: number
  image?: string
  alt?: string
  className?: string
}

export function ArtPiece({ variant, palette, seed, image, alt = "", className }: Props) {
  if (image) {
    return <img src={image} alt={alt} loading="lazy" className={cn("size-full object-cover", className)} />
  }
  return <GeneratedArt variant={variant} palette={palette} seed={seed} className={className} label={alt} />
}

function GeneratedArt({
  variant,
  palette,
  seed,
  className,
  label,
}: Omit<Props, "image" | "alt"> & { label: string }) {
  const uid = useId().replace(/:/g, "")
  const [top, bottom, a, b, c] = PALETTES[palette % PALETTES.length]
  const r = useMemo(() => rng(seed), [seed])

  const stars = useMemo(
    () => Array.from({ length: 40 }, () => ({ x: r() * 400, y: r() * 400, s: r() * 1.6 + 0.3, o: r() * 0.7 + 0.2 })),
    [r],
  )

  const id = (n: string) => `${n}-${uid}`

  let body: ReactNode = null

  if (variant === "sun") {
    body = (
      <>
        <rect width="400" height="400" fill={`url(#${id("bg")})`} />
        {stars.slice(0, 25).map((s, i) =>
          s.y < 200 ? <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={s.o} /> : null,
        )}
        <circle cx="200" cy="185" r="150" fill={a} opacity="0.35" filter={`url(#${id("blur")})`} />
        <mask id={id("stripes")}>
          <rect width="400" height="400" fill="#fff" />
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} x="0" y={200 + i * 14 + i * i} width="400" height={2 + i * 1.6} fill="#000" />
          ))}
        </mask>
        <circle cx="200" cy="185" r="105" fill={`url(#${id("sun")})`} mask={`url(#${id("stripes")})`} />
        <path d="M0 300 L70 245 L130 285 L210 220 L290 280 L340 250 L400 290 L400 400 L0 400Z" fill={top} opacity="0.75" />
        <path d="M0 340 L90 290 L170 330 L250 295 L330 335 L400 310 L400 400 L0 400Z" fill={top} />
        <path d="M0 340 L90 290 L170 330 L250 295 L330 335 L400 310" fill="none" stroke={b} strokeWidth="1.5" opacity="0.7" />
      </>
    )
  }

  if (variant === "orbit") {
    body = (
      <>
        <rect width="400" height="400" fill={`url(#${id("radial")})`} />
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={s.o} />
        ))}
        <circle cx="200" cy="200" r="110" fill={b} opacity="0.3" filter={`url(#${id("blur")})`} />
        <g transform="rotate(-22 200 200)">
          {[70, 100, 135, 175].map((rx, i) => (
            <ellipse key={rx} cx="200" cy="200" rx={rx} ry={rx * 0.38} fill="none" stroke={i % 2 ? c : a} strokeWidth="1.2" opacity={0.75 - i * 0.12} />
          ))}
          <circle cx={200 + 135} cy="200" r="7" fill={c} />
          <circle cx={200 - 100} cy="200" r="4" fill={a} />
        </g>
        <circle cx="200" cy="200" r="52" fill={`url(#${id("planet")})`} />
        <path d={sparkle(300, 95, 12)} fill="#fff" />
        <path d={sparkle(95, 300, 8)} fill={c} />
      </>
    )
  }

  if (variant === "bloom") {
    const petals = 8 + Math.floor(r() * 5)
    body = (
      <>
        <rect width="400" height="400" fill={top} />
        <g filter={`url(#${id("blurBig")})`}>
          <circle cx={90 + r() * 60} cy={90 + r() * 60} r="130" fill={a} opacity="0.85" />
          <circle cx={260 + r() * 60} cy={120 + r() * 60} r="120" fill={b} opacity="0.8" />
          <circle cx={150 + r() * 80} cy={290 + r() * 50} r="140" fill={c} opacity="0.7" />
          <circle cx="330" cy="330" r="90" fill={bottom} />
        </g>
        <g transform="translate(200 200)">
          {Array.from({ length: petals }, (_, i) => (
            <ellipse
              key={i}
              rx="24"
              ry="92"
              cy="-55"
              transform={`rotate(${(360 / petals) * i})`}
              fill="#fff"
              fillOpacity="0.1"
              stroke="#fff"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
          ))}
          <circle r="26" fill="#fff" opacity="0.9" />
          <circle r="16" fill={b} />
        </g>
        <path d={sparkle(320, 80, 10)} fill="#fff" />
        <path d={sparkle(80, 320, 7)} fill="#fff" opacity="0.8" />
      </>
    )
  }

  if (variant === "wave") {
    const colors = [a, b, c, a, b, top]
    body = (
      <>
        <rect width="400" height="400" fill={`url(#${id("bg")})`} />
        <circle cx="290" cy="120" r="46" fill={c} />
        <circle cx="290" cy="120" r="80" fill={c} opacity="0.25" filter={`url(#${id("blur")})`} />
        {colors.map((col, i) => {
          const y = 170 + i * 38
          const amp = 14 + r() * 22
          const ph = r() * 100
          return (
            <path
              key={i}
              d={`M0 ${y} C ${80 + ph} ${y - amp}, ${160 + ph} ${y + amp}, 240 ${y} S 360 ${y - amp}, 400 ${y} L400 400 L0 400Z`}
              fill={col}
              opacity={0.55 + i * 0.08}
            />
          )
        })}
      </>
    )
  }

  if (variant === "figure") {
    body = (
      <>
        <rect width="400" height="400" fill={`url(#${id("bg")})`} />
        {stars.slice(0, 20).map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={s.o} />
        ))}
        <circle cx="200" cy="175" r="140" fill={a} opacity="0.4" filter={`url(#${id("blur")})`} />
        {[120, 150, 182].map((rad, i) => (
          <circle key={rad} cx="200" cy="170" r={rad} fill="none" stroke={i === 1 ? b : c} strokeWidth="1" strokeDasharray={i === 2 ? "3 8" : undefined} opacity="0.6" />
        ))}
        <g fill={top} stroke={a} strokeWidth="2.5">
          {(
            <>
              <path d="M150 140 L158 70 L192 118Z" />
              <path d="M250 140 L242 70 L208 118Z" />
            </>
          )}
          <path d="M80 400 C80 300 130 255 200 255 C270 255 320 300 320 400Z" />
          <circle cx="200" cy="165" r="56" />
        </g>
        <ellipse cx="180" cy="168" rx="8" ry="5" fill={c} />
        <ellipse cx="220" cy="168" rx="8" ry="5" fill={c} />
        <ellipse cx="200" cy="168" rx="40" ry="10" fill={c} opacity="0.25" filter={`url(#${id("blurSmall")})`} />
        <path d={sparkle(95, 110, 14)} fill="#fff" />
        <path d={sparkle(315, 230, 9)} fill={b} />
        <path d={sparkle(305, 80, 6)} fill="#fff" />
      </>
    )
  }

  if (variant === "bauhaus") {
    const cols = [a, b, c, bottom, "#fff7ed"]
    const cells = Array.from({ length: 16 }, (_, i) => {
      const x = (i % 4) * 100
      const y = Math.floor(i / 4) * 100
      const kind = Math.floor(r() * 5)
      const f1 = cols[Math.floor(r() * cols.length)]
      let f2 = cols[Math.floor(r() * cols.length)]
      if (f2 === f1) f2 = top
      const corner = Math.floor(r() * 4)
      const cx = x + (corner % 2) * 100
      const cy = y + Math.floor(corner / 2) * 100
      return { x, y, kind, f1, f2, cx, cy }
    })
    body = (
      <>
        <rect width="400" height="400" fill={top} />
        {cells.map((cell, i) => (
          <g key={i}>
            <rect x={cell.x} y={cell.y} width="100" height="100" fill={cell.f2} />
            <clipPath id={id(`cell${i}`)}>
              <rect x={cell.x} y={cell.y} width="100" height="100" />
            </clipPath>
            <g clipPath={`url(#${id(`cell${i}`)})`}>
              {cell.kind === 0 && <circle cx={cell.cx} cy={cell.cy} r="100" fill={cell.f1} />}
              {cell.kind === 1 && <circle cx={cell.x + 50} cy={cell.y + 50} r="38" fill={cell.f1} />}
              {cell.kind === 2 && <circle cx={cell.x + 50} cy={cell.y + 100} r="50" fill={cell.f1} />}
              {cell.kind === 3 && <rect x={cell.x + 22} y={cell.y + 22} width="56" height="56" fill={cell.f1} transform={`rotate(45 ${cell.x + 50} ${cell.y + 50})`} />}
              {cell.kind === 4 && (
                <>
                  <circle cx={cell.x + 50} cy={cell.y + 50} r="40" fill="none" stroke={cell.f1} strokeWidth="10" />
                  <circle cx={cell.x + 50} cy={cell.y + 50} r="12" fill={cell.f1} />
                </>
              )}
            </g>
          </g>
        ))}
        <g transform="translate(200 200)">
          <circle r="62" fill={top} />
          <circle r="54" fill="#fff7ed" />
          <circle cx="-18" cy="-8" r="7" fill={top} />
          <circle cx="18" cy="-8" r="7" fill={top} />
          <path d="M-22 14 Q0 38 22 14" fill="none" stroke={top} strokeWidth="6" strokeLinecap="round" />
          <circle cx="-30" cy="12" r="7" fill={b} opacity="0.7" />
          <circle cx="30" cy="12" r="7" fill={b} opacity="0.7" />
        </g>
      </>
    )
  }

  return (
    <svg
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      className={cn("size-full", className)}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient id={id("bg")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
        <linearGradient id={id("sun")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
        <radialGradient id={id("radial")} cx="0.5" cy="0.5" r="0.7">
          <stop offset="0" stopColor={bottom} />
          <stop offset="1" stopColor={top} />
        </radialGradient>
        <radialGradient id={id("planet")} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.25" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </radialGradient>
        <filter id={id("blur")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="30" />
        </filter>
        <filter id={id("blurBig")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="45" />
        </filter>
        <filter id={id("blurSmall")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      {body}
    </svg>
  )
}
