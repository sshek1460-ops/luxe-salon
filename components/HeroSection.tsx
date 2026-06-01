"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import Image from "next/image"
import { Sparkles, ArrowRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = textRef.current?.querySelectorAll(".char")
      if (chars) {
        gsap.fromTo(chars, { y: 60, opacity: 0, rotateX: -15 }, { y: 0, opacity: 1, rotateX: 0, duration: 0.7, stagger: 0.025, ease: "power3.out", delay: 0.1 })
      }
      gsap.fromTo(".hero-sub", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, delay: 0.3, ease: "power2.out" })
      gsap.fromTo(".hero-cta", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, delay: 0.5, ease: "power2.out" })
      gsap.to(".hero-parallax", { y: -80, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 1 } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Image src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80" alt="Salon interior" fill className="hero-parallax object-cover" sizes="100vw" priority />
      <div className="absolute inset-0 bg-gradient-to-b from-salon-dark/70 via-salon-dark/50 to-salon-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-salon-sage/6 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div ref={textRef} className="space-y-4">
          <div className="hero-sub inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-salon-sage/20 bg-salon-dark/60 backdrop-blur-sm text-salon-sage-light text-xs tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Pune&apos;s Premium Beauty Destination
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-none text-balance">
            <span className="inline-block text-salon-gold/30 text-sm tracking-[0.3em] uppercase mb-2">Since 2010</span>
            {"Where Beauty".split("").map((c, i) => (
              <span key={i} className="char inline-block">{c === " " ? "\u00A0" : c}</span>
            ))}
            <br />
            {"Meets Elegance".split("").map((c, i) => (
              <span key={i} className="char inline-block text-salon-sage">{c === " " ? "\u00A0" : c}</span>
            ))}
          </h1>

          <p className="hero-sub text-salon-muted text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Discover award-winning hair styling, couture makeup artistry, advanced skincare,
            <br className="hidden md:block" />
            and bespoke bridal services — all in the heart of Pune.
          </p>

          <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a href="#contact" className="group relative inline-flex items-center gap-2 bg-salon-sage text-white px-8 py-3.5 rounded font-semibold tracking-wide overflow-hidden hover:bg-salon-sage-dark transition-colors duration-300">
              Book an Appointment <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-salon-gold/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </a>
            <a href="#services" className="inline-flex items-center gap-2 text-salon-muted hover:text-white px-8 py-3.5 rounded border border-salon-border hover:border-salon-gold/30 hover:text-salon-gold-light transition-all group">
              Explore Services <span className="text-salon-gold/60 group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="w-6 h-10 rounded-full border-2 border-salon-sage/30 flex items-start justify-center pt-2">
          <div className="w-1 h-3 rounded-full bg-gradient-to-b from-salon-sage to-salon-gold" />
        </motion.div>
      </div>
    </section>
  )
}
