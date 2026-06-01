"use client"
import { useEffect, useState } from "react"

export default function ScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const t = window.scrollY, d = document.documentElement.scrollHeight - window.innerHeight
      setP(d > 0 ? (t / d) * 100 : 0)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-[2px] bg-salon-border/30">
      <div className="h-full bg-gradient-to-r from-salon-sage-dark via-salon-sage to-salon-sage-light transition-all duration-150 ease-out" style={{ width: `${p}%` }} />
    </div>
  )
}
