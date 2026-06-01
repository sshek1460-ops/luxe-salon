"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

export default function Footer() {
  const creditRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
      tl.fromTo(".credit-line", { scaleX: 0 }, { scaleX: 1, duration: 0.8 })
      tl.fromTo(".credit-text", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.3")
      tl.fromTo(".credit-star", { scale: 0, rotate: -180 }, { scale: 1, rotate: 0, duration: 0.4, stagger: 0.08 }, "-=0.3")
    }, creditRef)
    return () => ctx.revert()
  }, [])

  return (
    <footer className="border-t border-salon-border pt-8 pb-0">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 pb-8">
        <div className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-salon-sage to-salon-sage-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-display text-sm tracking-wider text-white">
            LUXE <span className="text-salon-sage">SALON</span>
          </span>
        </div>
        <p className="text-salon-muted text-xs">&copy; {new Date().getFullYear()} LUXE SALON. All rights reserved.</p>
        <div className="flex items-center gap-4 text-xs text-salon-muted/60">
          <span>Pune, Maharashtra</span>
          <span className="w-1 h-1 rounded-full bg-salon-sage/40" />
          <span>+91 98765 43210</span>
          <span className="w-1 h-1 rounded-full bg-salon-sage/40" />
          <span>hello@luxesalon.in</span>
        </div>
      </div>

      <div ref={creditRef} className="relative border-t border-salon-border/40">
        <div className="credit-line absolute top-0 left-1/2 -translate-x-1/2 h-[1px] bg-gradient-to-r from-transparent via-salon-gold to-transparent w-3/4 max-w-xs origin-center" />
        <div className="max-w-7xl mx-auto px-6 py-5 text-center">
          <p className="relative inline-flex items-center gap-2">
            <motion.span className="credit-star inline-block text-salon-gold/40 text-[10px]"
              whileHover={{ scale: 1.8, rotate: 180, color: "#D4AF37" }} transition={{ type: "spring", stiffness: 400 }}>
              ✦
            </motion.span>
            <span className="credit-text text-[11px] tracking-[0.25em] uppercase">
              Designed by{" "}
              <motion.span
                className="relative font-semibold bg-gradient-to-r from-salon-gold via-salon-sage to-salon-gold bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient inline-block"
                whileHover={{ scale: 1.15 }}
                transition={{ type: "spring", stiffness: 400, damping: 8 }}
              >
                WEBEE DEVELOPERS
              </motion.span>
            </span>
            <motion.span className="credit-star inline-block text-salon-gold/40 text-[10px]"
              whileHover={{ scale: 1.8, rotate: -180, color: "#D4AF37" }} transition={{ type: "spring", stiffness: 400 }}>
              ✦
            </motion.span>
          </p>
        </div>
      </div>
    </footer>
  )
}
