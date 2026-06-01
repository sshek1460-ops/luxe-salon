"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import { Scissors, Sparkles, Eye, ShowerHead, Palette, Heart } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const services = [
  { icon: Scissors, title: "Haircut & Styling", desc: "Precision cuts, blow-dries, and custom styling for every hair type and texture. Includes consultation, shampoo, and finish.", price: "from ₹999" },
  { icon: Palette, title: "Hair Color", desc: "Balayage, highlights, global color, glossing, and fashion shades using L'Oréal & Wella professional color lines.", price: "from ₹2,499" },
  { icon: Heart, title: "Bridal Package", desc: "Complete bridal journey with trial sessions, hairstyling, HD airbrush makeup, touch-up kit, and mother-of-bride services.", price: "from ₹14,999" },
  { icon: Sparkles, title: "Makeup Artistry", desc: "Airbrush, HD, and natural glam makeup for engagements, sangeet, receptions, parties, and editorial shoots.", price: "from ₹2,999" },
  { icon: ShowerHead, title: "Hair Treatments", desc: "Keratin smoothing, bonding repair, deep conditioning, scalp therapy, and Olaplex treatments for damaged hair.", price: "from ₹1,499" },
  { icon: Eye, title: "Skincare & Facials", desc: "Customized hydrating, brightening, and anti-aging facials using Bioderma & professional derma-cosmetique lines.", price: "from ₹1,799" },
]

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".svc", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%" } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="services" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-salon-dark via-salon-dark-light/20 to-salon-dark pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs tracking-[0.2em] uppercase text-salon-sage">Services</span>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Premium{" "}<span className="text-salon-sage">Services</span>
          </h2>
          <p className="text-salon-muted max-w-xl mx-auto">Indulge in our range of expert services designed to make you feel beautiful. Every service includes a thorough consultation, premium products, and finishing touches.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(s => (
            <motion.div key={s.title} className="svc bg-salon-card border border-salon-border rounded-xl p-6 hover:border-salon-sage/30 hover:shadow-[0_0_30px_-8px_rgba(156,175,136,0.06)] transition-all duration-500 group"
              whileHover={{ y: -3, scale: 1.01 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="w-12 h-12 rounded-lg bg-salon-sage/10 flex items-center justify-center mb-4 group-hover:bg-salon-sage/20 group-hover:scale-110 transition-all duration-300">
                <s.icon className="w-6 h-6 text-salon-sage" />
              </div>
              <h3 className="text-white font-semibold mb-2">{s.title}</h3>
              <p className="text-salon-muted text-sm leading-relaxed">{s.desc}</p>
              <div className="text-salon-gold text-xs font-semibold mt-2 opacity-80">{s.price}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
