"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export function TubelightNavBar({ items, className }) {
  const [activeTab, setActiveTab] = useState(items[0].name)

  const handleClick = (item) => {
    setActiveTab(item.name)
    if (item.href) {
      const el = document.querySelector(item.href)
      if (el) el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className={cn("flex items-center", className)}>
      <div className="flex items-center gap-1 bg-slate-100/80 border border-slate-200/80 backdrop-blur-sm py-1 px-1 rounded-full">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.name

          return (
            <button
              key={item.name}
              onClick={() => handleClick(item)}
              className={cn(
                "relative cursor-pointer text-sm font-medium px-5 py-2 rounded-full transition-colors duration-150 focus:outline-none",
                "text-slate-500 hover:text-teal-600",
                isActive && "text-teal-700",
              )}
            >
              {/* Desktop: text label */}
              <span className="hidden md:inline relative z-10">{item.name}</span>
              {/* Mobile: icon */}
              <span className="md:hidden relative z-10">
                <Icon size={17} strokeWidth={2.5} />
              </span>

              {isActive && (
                <motion.div
                  layoutId="tubelight-pill"
                  className="absolute inset-0 w-full bg-white rounded-full shadow-sm border border-teal-100 -z-10"
                  initial={false}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                >
                  {/* Tubelight glow bar at top */}
                  <div className="absolute -top-[3px] left-1/2 -translate-x-1/2 w-6 h-[3px] bg-teal-500 rounded-full overflow-visible">
                    <div className="absolute w-10 h-4 bg-teal-400/30 rounded-full blur-md -top-1 -left-2" />
                    <div className="absolute w-6 h-3 bg-teal-400/40 rounded-full blur-sm -top-0.5 left-0" />
                  </div>
                </motion.div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
