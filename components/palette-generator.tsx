"use client"

import { Plus, Eye, Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { ColorScheme } from "@/lib/color-utils"

interface PaletteGeneratorProps {
  onGenerate: (baseColor: string, scheme: ColorScheme) => void
  onAddColor: () => void
  onToggleTryOut: () => void
  showTryOut: boolean
  baseColor: string
  onBaseColorChange: (color: string) => void
  colorScheme: ColorScheme
  onSchemeChange: (scheme: ColorScheme) => void
}

export function PaletteGenerator({
  onGenerate,
  onAddColor,
  onToggleTryOut,
  showTryOut,
  baseColor,
  onBaseColorChange,
  colorScheme,
  onSchemeChange,
}: PaletteGeneratorProps) {
  const schemes: { value: ColorScheme; label: string; description: string }[] = [
    { value: "monochromatic", label: "Monochromatic", description: "Variations of one color" },
    { value: "analogous", label: "Analogous", description: "Adjacent colors" },
    { value: "complementary", label: "Complementary", description: "Opposite colors" },
    { value: "triadic", label: "Triadic", description: "Three evenly spaced colors" },
    { value: "tetradic", label: "Tetradic", description: "Four colors in pairs" },
    { value: "split-complementary", label: "Split Complementary", description: "Base + two adjacent to complement" },
  ]

  return (
    <Card className="p-6 mb-8 bg-card/50 backdrop-blur-sm border-border/50">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="base-color" className="text-sm font-medium">
              Base Color
            </Label>
            <div className="flex gap-3 items-center">
              <input
                id="base-color"
                type="color"
                value={baseColor}
                onChange={(e) => onBaseColorChange(e.target.value)}
                className="h-12 w-20 rounded-lg cursor-pointer border-2 border-border bg-transparent"
              />
              <input
                type="text"
                value={baseColor}
                onChange={(e) => onBaseColorChange(e.target.value)}
                className="flex-1 h-12 px-4 rounded-lg border border-border bg-background/50 backdrop-blur-sm font-mono text-sm"
                placeholder="#000000"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="color-scheme" className="text-sm font-medium">
              Color Scheme
            </Label>
            <Select value={colorScheme} onValueChange={(value) => onSchemeChange(value as ColorScheme)}>
              <SelectTrigger id="color-scheme" className="h-12 bg-background/50 backdrop-blur-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {schemes.map((scheme) => (
                  <SelectItem key={scheme.value} value={scheme.value}>
                    <div className="flex flex-col">
                      <span className="font-medium">{scheme.label}</span>
                      <span className="text-xs text-muted-foreground">{scheme.description}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 items-center justify-center">
          <Button
            onClick={() => onGenerate(baseColor, colorScheme)}
            size="lg"
            className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
          >
            <Palette className="w-5 h-5" />
            Generate Palette
          </Button>

          <Button onClick={onAddColor} size="lg" variant="outline" className="gap-2 bg-transparent">
            <Plus className="w-5 h-5" />
            Add Color
          </Button>

          <Button onClick={onToggleTryOut} size="lg" variant={showTryOut ? "default" : "outline"} className="gap-2">
            <Eye className="w-5 h-5" />
            {showTryOut ? "Exit" : "Preview"} Mode
          </Button>
        </div>
      </div>
    </Card>
  )
}
