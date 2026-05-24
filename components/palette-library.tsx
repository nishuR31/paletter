"use client"

import { useState, useEffect, useRef } from "react"
import { professionalPalettes, categories } from "@/lib/professional-palettes"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Sparkles } from "lucide-react"
import type { ColorPalette } from "@/lib/types"

interface PaletteLibraryProps {
  onSelectPalette: (palette: ColorPalette) => void
}

export function PaletteLibrary({ onSelectPalette }: PaletteLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [visiblePalettes, setVisiblePalettes] = useState<Set<string>>(new Set())
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisiblePalettes((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.1 },
    )

    return () => observerRef.current?.disconnect()
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll("[data-palette-card]")
    elements.forEach((el) => observerRef.current?.observe(el))
  }, [searchQuery, selectedCategory])

  const filteredPalettes = professionalPalettes.filter((palette) => {
    const matchesSearch =
      palette.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      palette.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      palette.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCategory = selectedCategory === "All" || palette.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const handleSelectPalette = (colors: string[]) => {
    const palette: ColorPalette = colors.map((hex) => ({ hex }))
    onSelectPalette(palette)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-primary">
        <Sparkles className="w-5 h-5" />
        <h2 className="text-2xl font-bold">Professional Palettes</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search palettes, tags, or categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant={selectedCategory === "All" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory("All")}
        >
          All
        </Button>
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPalettes.map((palette) => (
          <div
            key={palette.id}
            id={palette.id}
            data-palette-card
            className={`group bg-card border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer ${
              visiblePalettes.has(palette.id) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            onClick={() => handleSelectPalette(palette.colors)}
          >
            <div className="flex h-24">
              {palette.colors.map((color, idx) => (
                <div
                  key={idx}
                  className="flex-1 transition-all duration-300 group-hover:scale-105"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <div className="p-4 space-y-2">
              <h3 className="font-semibold text-lg">{palette.name}</h3>
              <p className="text-sm text-muted-foreground">{palette.description}</p>
              <div className="flex flex-wrap gap-1">
                {palette.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPalettes.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p>No palettes found matching your search.</p>
        </div>
      )}
    </div>
  )
}
