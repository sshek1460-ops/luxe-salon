"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import { Quote, Star } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  { name: "Shruti K.", result: "Bridal Package", text: "Absolutely stunning work on my wedding day! The makeup lasted 14 hours and looked flawless in every photo. The trial session helped me feel completely prepared. Thank you LUXE for making me feel like the most beautiful bride!", rating: 5 },
  { name: "Meera P.", result: "Balayage + Cut", text: "Best hair color I've ever had — and I've tried dozens of salons in Pune! The balayage is so natural and dimensional. Rohan really listened to what I wanted and delivered beyond my expectations. Finally found my forever salon.", rating: 5 },
  { name: "Ankita R.", result: "Facial + Makeup", text: "The signature facial left my skin glowing for days. The consultation was thorough — they analyzed my skin type and customized everything. My makeup for the Diwali party was absolutely flawless. Worth every penny!", rating: 5 },
  { name: "Kavita D.", result: "Keratin Treatment", text: "I had frizzy, unmanageable hair my whole life. After one session of the keratin treatment with Ananya, my hair is silky smooth and so easy to style. Life-changing results, highly recommend!", rating: 5 },
]

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".test", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%" } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="testimonials" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-salon-dark-light/10 via-salon-dark to-salon-dark-light/10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs tracking-[0.2em] uppercase text-salon-sage">Testimonials</span>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            What Our{" "}<span className="text-salon-sage">Clients Say</span>
          </h2>
          <p className="text-salon-muted max-w-xl mx-auto">Don&apos;t take our word for it — hear from our clients across Pune who trust us with their hair, makeup, and skincare needs.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map(t => (
            <motion.div key={t.name} className="test bg-salon-card border border-salon-border rounded-xl p-8 relative hover:border-salon-sage/30 transition-all duration-500"
              whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 300 }}>
              <Quote className="w-8 h-8 text-salon-sage/20 absolute top-6 right-6" />
              <p className="text-salon-muted leading-relaxed mb-6 relative z-10">&ldquo;{t.text}&rdquo;</p>
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-salon-gold fill-salon-gold" />)}
              </div>
              <div className="border-t border-salon-border pt-4">
                <div className="font-semibold text-white text-sm">{t.name}</div>
                <div className="text-salon-sage text-xs mt-1">{t.result}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
