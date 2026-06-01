"use client"
import { useState, useEffect } from "react"
import { Menu, X, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#stylists", label: "Stylists" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-700", scrolled ? "bg-salon-dark/95 backdrop-blur-xl border-b border-salon-border shadow-2xl shadow-black/20" : "bg-transparent")}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-salon-sage to-salon-sage-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display text-xl tracking-wider text-white">
            LUXE <span className="text-salon-sage relative">SALON
              <span className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-salon-sage scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </span>
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="relative text-sm tracking-widest uppercase text-salon-muted hover:text-salon-sage-light transition-colors duration-300 py-1">
              {l.label}
              <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-salon-sage scale-x-0 hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
          <a href="#contact" className="relative text-sm tracking-widest uppercase bg-salon-sage text-white px-6 py-2.5 rounded font-semibold overflow-hidden group hover:bg-salon-sage-dark transition-colors duration-300">
            Book Now <span className="inline-block ml-1 text-salon-gold-light group-hover:animate-pulse">✦</span>
          </a>
        </nav>
        <button className="lg:hidden text-white" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden bg-salon-dark/98 backdrop-blur-xl border-t border-salon-border overflow-hidden">
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map(l => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm tracking-widest uppercase text-salon-muted hover:text-salon-sage-light transition-colors py-2">{l.label}</a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="text-sm tracking-widest uppercase bg-salon-sage text-white px-6 py-3 rounded font-semibold text-center hover:bg-salon-sage-dark transition-colors mt-2">Book Now</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
