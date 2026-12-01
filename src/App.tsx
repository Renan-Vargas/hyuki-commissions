import { MotionConfig } from "motion/react"
import { About } from "@/components/sections/About"
import { Faq } from "@/components/sections/Faq"
import { FinalCta } from "@/components/sections/FinalCta"
import { Footer } from "@/components/sections/Footer"
import { Hero } from "@/components/sections/Hero"
import { Marquee } from "@/components/sections/Marquee"
import { Navbar } from "@/components/sections/Navbar"
import { Portfolio } from "@/components/sections/Portfolio"
import { Pricing } from "@/components/sections/Pricing"
import { Process } from "@/components/sections/Process"

export default function App() {
  return (
    // reducedMotion="user": respeita quem desativou animações no sistema
    <MotionConfig reducedMotion="user">
      <Navbar />
      {/* overflow-x-clip: os brilhos decorativos não podem criar rolagem lateral no celular */}
      <main className="relative overflow-x-clip">
        <Hero />
        <Marquee />
        <About />
        <Portfolio />
        <Process />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </MotionConfig>
  )
}
