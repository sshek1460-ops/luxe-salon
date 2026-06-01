"use client"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import { MapPin, Phone, Clock, Send, MessageCircle } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const WHATSAPP_NUMBER = "919876543210"

function waLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".con", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%" } })
    }, ref)
    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const fd = new FormData(e.target as HTMLFormElement)
    const name = fd.get("name") as string
    const phone = fd.get("phone") as string
    const service = fd.get("service") as string
    const date = fd.get("date") as string
    const notes = fd.get("notes") as string

    const msg = [
      "🆕 *New Appointment Request*",
      `👤 *Name:* ${name}`,
      `📞 *Phone:* ${phone}`,
      `💇 *Service:* ${service}`,
      `📅 *Preferred Date:* ${date}`,
      ...(notes ? [`📝 *Notes:* ${notes}`] : []),
    ].join("\n")

    setSubmitted(true)
    window.open(waLink(msg), "_blank")
  }

  return (
    <section ref={ref} id="contact" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs tracking-[0.2em] uppercase text-salon-sage">Contact</span>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Book Your{" "}<span className="text-salon-sage">Appointment</span>
          </h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-6">
            <motion.div className="con flex items-start gap-4 group" whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="w-10 h-10 rounded-lg bg-salon-sage/10 flex items-center justify-center shrink-0 group-hover:bg-salon-sage/20 group-hover:scale-110 transition-all duration-300">
                <MapPin className="w-5 h-5 text-salon-sage" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Address</h4>
                <p className="text-salon-muted text-sm">Shop 4, Seasons Mall, Magarpatta Road,<br />Pune, Maharashtra 411028</p>
              </div>
            </motion.div>
            <motion.div className="con flex items-start gap-4 group" whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="w-10 h-10 rounded-lg bg-salon-sage/10 flex items-center justify-center shrink-0 group-hover:bg-salon-sage/20 group-hover:scale-110 transition-all duration-300">
                <Phone className="w-5 h-5 text-salon-sage" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Phone</h4>
                <p className="text-salon-muted text-sm">+91 98765 43210<br />+91 98765 43211</p>
              </div>
            </motion.div>
            <motion.div className="con flex items-start gap-4 group" whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="w-10 h-10 rounded-lg bg-salon-sage/10 flex items-center justify-center shrink-0 group-hover:bg-salon-sage/20 group-hover:scale-110 transition-all duration-300">
                <Clock className="w-5 h-5 text-salon-sage" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Hours</h4>
                <p className="text-salon-muted text-sm">Tue–Sun: 10 AM – 8 PM<br />Monday: Closed<br />Sunday walk-ins welcome</p>
              </div>
            </motion.div>
            <motion.a href={waLink("Hi LUXE SALON! I'd like to book an appointment.")} target="_blank" rel="noopener noreferrer"
              className="con inline-flex items-center gap-3 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 px-6 py-3 rounded-xl hover:bg-[#25D366]/20 hover:border-[#25D366]/30 transition-all mt-4"
              whileHover={{ scale: 1.02, x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
              <MessageCircle className="w-5 h-5" />
              <span className="font-semibold">Chat on WhatsApp</span>
            </motion.a>
          </div>
          <form ref={formRef} onSubmit={handleSubmit} className="con space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="text" name="name" placeholder="Your Name" required
                className="w-full bg-salon-card border border-salon-border rounded-lg px-4 py-3 text-sm text-white placeholder-salon-muted focus:outline-none focus:border-salon-sage/50 focus:shadow-[0_0_20px_-5px_rgba(156,175,136,0.1)] transition-all" />
              <input type="tel" name="phone" placeholder="Phone Number" required
                className="w-full bg-salon-card border border-salon-border rounded-lg px-4 py-3 text-sm text-white placeholder-salon-muted focus:outline-none focus:border-salon-sage/50 focus:shadow-[0_0_20px_-5px_rgba(156,175,136,0.1)] transition-all" />
            </div>
            <select name="service" required className="w-full bg-salon-card border border-salon-border rounded-lg px-4 py-3 text-sm text-salon-muted focus:outline-none focus:border-salon-sage/50 focus:shadow-[0_0_20px_-5px_rgba(156,175,136,0.1)] transition-all">
              <option value="">Select Service</option>
              <option value="Haircut & Styling">Haircut & Styling</option>
              <option value="Hair Color">Hair Color</option>
              <option value="Bridal Package">Bridal Package</option>
              <option value="Makeup Artistry">Makeup Artistry</option>
              <option value="Hair Treatment">Hair Treatment</option>
              <option value="Skincare & Facial">Skincare & Facial</option>
            </select>
            <select name="date" required className="w-full bg-salon-card border border-salon-border rounded-lg px-4 py-3 text-sm text-salon-muted focus:outline-none focus:border-salon-sage/50 transition-all">
              <option value="">Preferred Date</option>
              <option value="Today">Today</option>
              <option value="Tomorrow">Tomorrow</option>
              <option value="This Week">This Week</option>
              <option value="Next Week">Next Week</option>
            </select>
            <textarea name="notes" rows={3} placeholder="Additional Notes" className="w-full bg-salon-card border border-salon-border rounded-lg px-4 py-3 text-sm text-white placeholder-salon-muted focus:outline-none focus:border-salon-sage/50 focus:shadow-[0_0_20px_-5px_rgba(156,175,136,0.1)] transition-all resize-none" />
            <motion.button type="submit" className="w-full flex items-center justify-center gap-2 bg-salon-sage text-white py-3.5 rounded-lg font-semibold hover:bg-salon-sage-dark transition-colors"
              whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              {submitted ? "✅ Sent! Check WhatsApp" : "Book Appointment"}
              <Send className="w-4 h-4" />
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  )
}
