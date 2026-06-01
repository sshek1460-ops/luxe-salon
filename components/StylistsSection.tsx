"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import Image from "next/image"
import { Award, Star } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const stylists = [
  { name: "Ananya Sharma", specialty: "Master Hair Stylist", cert: "L'Oréal Professionnel", rating: "4.9", exp: "12 yrs", bio: "Specializes in precision cuts, volume styling, and textured hair. Trained at Toni&Guy London.", img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80" },
  { name: "Priya Deshmukh", specialty: "Lead Makeup Artist", cert: "MAC Certified", rating: "4.8", exp: "8 yrs", bio: "Expert in HD airbrush, bridal, and editorial makeup. Published in Vogue India, Grazia.", img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&q=80" },
  { name: "Rohan Joshi", specialty: "Color Specialist", cert: "Wella Top Artist", rating: "4.9", exp: "10 yrs", bio: "Master of balayage, color correction, and fashion shades. L'Oréal Color Trophy finalist 2023.", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" },
  { name: "Neha Patel", specialty: "Skincare Expert", cert: "CIDESCO International", rating: "4.7", exp: "9 yrs", bio: "Advanced facials, microdermabrasion, and chemical peels. Trained in Paris at Bioderma Institute.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
]

export default function StylistsSection() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".sty", { y: 40, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%" } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="stylists" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs tracking-[0.2em] uppercase text-salon-sage">Stylists</span>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Meet Our{" "}<span className="text-salon-sage">Experts</span>
          </h2>
          <p className="text-salon-muted max-w-xl mx-auto">Talented professionals dedicated to bringing your vision to life. Each team member brings years of advanced training and a true passion for their craft.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stylists.map(t => (
            <motion.div key={t.name} className="sty bg-salon-card border border-salon-border rounded-xl p-6 text-center hover:border-salon-sage/30 hover:shadow-[0_0_30px_-8px_rgba(156,175,136,0.06)] transition-all duration-500 group"
              whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-2 border-salon-sage/10 group-hover:border-salon-sage/40 group-hover:scale-105 transition-all duration-300">
                <Image src={t.img} alt={t.name} width={80} height={80} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-white font-semibold mb-1">{t.name}</h3>
              <p className="text-sm text-salon-muted mb-1">{t.specialty}</p>
              <p className="text-xs text-salon-sage/70 mb-3">{t.exp}</p>
              <p className="text-xs text-salon-muted/60 leading-relaxed mb-4">{t.bio}</p>
              <div className="flex items-center justify-center gap-3 text-xs">
                <span className="flex items-center gap-1 text-salon-sage group-hover:scale-105 transition-transform"><Award className="w-3 h-3" /> {t.cert}</span>
                <span className="flex items-center gap-1 text-salon-sage group-hover:scale-105 transition-transform"><Star className="w-3 h-3 fill-current" /> {t.rating}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
