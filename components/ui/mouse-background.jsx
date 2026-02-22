"use client"

import { useEffect, useRef } from "react"

const ORBS = [
  { w: 520, h: 520, lerp: 0.055, followX: 0.28, followY: 0.22, baseX: 0.15, baseY: 0.25 },
  { w: 380, h: 380, lerp: 0.038, followX: -0.20, followY: -0.15, baseX: 0.72, baseY: 0.60 },
  { w: 260, h: 260, lerp: 0.07,  followX: 0.40, followY: 0.35, baseX: 0.55, baseY: 0.15 },
]

const VARIANTS = {
  light: [
    "bg-teal-400/[0.10] blur-3xl",
    "bg-cyan-300/[0.09] blur-3xl",
    "bg-sky-400/[0.12] blur-2xl",
  ],
  soft: [
    "bg-teal-300/[0.12] blur-3xl",
    "bg-cyan-400/[0.09] blur-3xl",
    "bg-sky-300/[0.13] blur-2xl",
  ],
  dark: [
    "bg-white/[0.06] blur-3xl",
    "bg-cyan-300/[0.08] blur-3xl",
    "bg-teal-200/[0.07] blur-2xl",
  ],
}

export function MouseBackground({ variant = "light" }) {
  const containerRef = useRef(null)
  const orbRefs = useRef([null, null, null])
  const stateRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const section = container.parentElement
    if (!section) return

    // Initialize lerp positions from screen-space base positions
    const rect = section.getBoundingClientRect()
    const state = ORBS.map((orb) => ({
      x: orb.baseX * rect.width - orb.w / 2,
      y: orb.baseY * rect.height - orb.h / 2,
    }))
    stateRef.current = state

    // Apply initial positions immediately (no jump on first frame)
    orbRefs.current.forEach((el, i) => {
      if (el) el.style.transform = `translate(${state[i].x}px, ${state[i].y}px)`
    })

    // Mouse position relative to section (normalized 0-1)
    let mouse = { x: 0.5, y: 0.5 }
    let raf = null

    const onMouseMove = (e) => {
      const r = section.getBoundingClientRect()
      mouse.x = (e.clientX - r.left) / Math.max(r.width, 1)
      mouse.y = (e.clientY - r.top) / Math.max(r.height, 1)
    }

    const tick = () => {
      const r = section.getBoundingClientRect()
      const W = r.width
      const H = r.height

      ORBS.forEach((orb, i) => {
        const el = orbRefs.current[i]
        if (!el || !stateRef.current) return

        const targetX = (orb.baseX + (mouse.x - 0.5) * orb.followX) * W - orb.w / 2
        const targetY = (orb.baseY + (mouse.y - 0.5) * orb.followY) * H - orb.h / 2

        stateRef.current[i].x += (targetX - stateRef.current[i].x) * orb.lerp
        stateRef.current[i].y += (targetY - stateRef.current[i].y) * orb.lerp

        el.style.transform = `translate(${stateRef.current[i].x}px, ${stateRef.current[i].y}px)`
      })

      raf = requestAnimationFrame(tick)
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true })
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener("mousemove", onMouseMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const colors = VARIANTS[variant] ?? VARIANTS.light

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      {ORBS.map((orb, i) => (
        <div
          key={i}
          ref={(el) => (orbRefs.current[i] = el)}
          className={`absolute top-0 left-0 rounded-full will-change-transform ${colors[i]}`}
          style={{ width: orb.w, height: orb.h }}
        />
      ))}

      {/* Subtle animated dot grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          color: variant === "dark" ? "rgba(255,255,255,0.5)" : "rgba(13,148,136,0.35)",
        }}
      />
    </div>
  )
}
