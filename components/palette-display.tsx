"use client"

import { useEffect, useRef } from "react"
import { ColorCard } from "@/components/color-card"
import type { ColorPalette } from "@/lib/types"

interface PaletteDisplayProps {
  palette: ColorPalette
  onColorChange: (index: number, newColor: string) => void
  onRemoveColor: (index: number) => void
}

export function PaletteDisplay({ palette, onColorChange, onRemoveColor }: PaletteDisplayProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in", "fade-in", "slide-in-from-bottom-4")
          }
        })
      },
      { threshold: 0.1 },
    )

    const cards = containerRef.current?.querySelectorAll(".color-card")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [palette])

  return (
    <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
      {palette.map((color, index) => (
        <ColorCard
          key={`${color.hex}-${index}`}
          color={color}
          index={index}
          onColorChange={onColorChange}
          onRemove={onRemoveColor}
        />
      ))}
    </div>
  )
}
