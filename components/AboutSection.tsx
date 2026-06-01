"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import Image from "next/image"
import { Award, Users, Scissors, Star } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: "15+", label: "Years Experience", icon: Award },
  { value: "5K+", label: "Happy Clients", icon: Users },
  { value: "50+", label: "Services Offered", icon: Scissors },
  { value: "4.9", label: "Google Rating", icon: Star },
]

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".about-r", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%" } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="about" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-salon-dark via-transparent to-salon-dark pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="about-r relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=800&q=80" alt="Salon interior" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-salon-dark/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl border border-salon-sage/20 bg-salon-dark/80 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center">
                <div className="font-display text-2xl text-salon-sage">4.9</div>
                <div className="text-[10px] text-salon-muted tracking-wider uppercase">Google Rating</div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <span className="about-r inline-block text-xs tracking-[0.2em] uppercase text-salon-sage">About Us</span>
            <h2 className="about-r font-display text-4xl md:text-5xl text-white leading-tight">
              Where Art Meets<br />
              <span className="text-salon-sage">Hair & Beauty</span>
            </h2>
            <p className="about-r text-salon-muted leading-relaxed text-lg">
              Founded in 2010, LUXE SALON has grown from a small studio to one of Pune&apos;s most
              awarded beauty destinations. Our philosophy is simple: every client deserves to feel
              extraordinary. We combine technical mastery with genuine warmth to create experiences
              that stay with you long after you leave our chair.
            </p>
            <p className="about-r text-salon-muted leading-relaxed">
              From precision haircuts and transformative balayage to elegant bridal makeup and
              rejuvenating skincare — every service uses professional-grade products from L&apos;Oréal,
              Wella, MAC, and Bioderma. Our stylists regularly train in London, Paris, and Milan to
              stay ahead of global trends.
            </p>
            <p className="about-r text-salon-muted leading-relaxed">
              We&apos;re proud to have been voted &ldquo;Best Salon in Pune&rdquo; by Pune Mirror 4 years
              running and maintain a 4.9-star Google rating with over 5,000 happy clients.
            </p>
            <div className="about-r grid grid-cols-2 gap-4 pt-2">
              {stats.map(s => (
                <motion.div key={s.label} className="group bg-salon-card border border-salon-border rounded-xl p-4 hover:border-salon-sage/30 transition-all duration-500"
                  whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
                  <s.icon className="w-5 h-5 text-salon-sage mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <div className="font-display text-2xl text-white mb-0.5">{s.value}</div>
                  <div className="text-xs text-salon-muted">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
