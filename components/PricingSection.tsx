"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import { Check, ArrowRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const plans = [
  {
    name: "Essential", price: "₹1,999", desc: "Perfect for regular maintenance and quick touch-ups",
    features: ["Precision haircut & blow-dry", "Basic styling with finish", "Shampoo & deep conditioner", "Tea/coffee service", "Style consultation"],
  },
  {
    name: "Luxe", price: "₹4,999", desc: "Most popular — our signature full experience", popular: true,
    features: ["Everything in Essential", "Full hair color or balayage", "Deep conditioning treatment", "Professional makeup application", "Eyebrow shaping", "Complimentary sparkling wine"],
  },
  {
    name: "Bridal", price: "₹14,999", desc: "Complete bridal journey — from trial to the big day",
    features: ["Trial session (hair + makeup)", "Bridal hair styling (any look)", "HD Airbrush makeup", "Touch-up kit for the wedding", "Mother of bride/groom makeup", "2 additional services (bridesmaids)", "Complimentary pre-bridal facial"],
  },
]

export default function PricingSection() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".prc", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%" } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="pricing" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-salon-dark via-salon-dark-light/20 to-salon-dark pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs tracking-[0.2em] uppercase text-salon-sage">Pricing</span>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Invest in{" "}<span className="text-salon-sage">Yourself</span>
          </h2>
          <p className="text-salon-muted max-w-xl mx-auto">Transparent pricing, exceptional service. All packages include a free consultation and premium finish.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map(p => (
            <motion.div key={p.name} className={`prc relative bg-salon-card border rounded-xl p-8 ${p.popular ? "border-salon-sage scale-105 md:scale-110" : "border-salon-border"}`}
              whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300 }}>
              {p.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-salon-sage text-white text-[10px] tracking-[0.2em] uppercase font-bold px-4 py-1 rounded-full">Most Popular</div>}
              <h3 className="font-display text-xl text-white mb-1">{p.name}</h3>
              <div className="font-display text-4xl text-salon-sage mb-1">{p.price}</div>
              <p className="text-sm text-salon-muted mb-6">{p.desc}</p>
              <ul className="space-y-3 mb-8">
                {p.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-salon-muted group/li">
                    <Check className="w-4 h-4 text-salon-sage shrink-0 mt-0.5 group-hover/li:scale-110 transition-transform" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`group relative flex items-center justify-center gap-2 w-full py-3 rounded font-semibold text-sm overflow-hidden ${p.popular ? "bg-salon-sage text-white hover:bg-salon-sage-dark" : "border border-salon-border text-salon-muted hover:border-salon-sage/30 hover:text-white"} transition-all`}>
                <span className="relative z-10">Book Now</span>
                <ArrowRight className="w-3.5 h-3.5 relative z-10 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
