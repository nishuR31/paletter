"use client"

import { useState } from "react"
import { Copy, Check, X, Pipette } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { hexToRgb, hexToHsl, hexToRgba, getContrastColor } from "@/lib/color-utils"
import type { Color } from "@/lib/types"

interface ColorCardProps {
  color: Color
  index: number
  onColorChange: (index: number, newColor: string) => void
  onRemove: (index: number) => void
}

export function ColorCard({ color, index, onColorChange, onRemove }: ColorCardProps) {
  const [copied, setCopied] = useState(false)
  const [activeFormat, setActiveFormat] = useState("hex")

  const rgb = hexToRgb(color.hex)
  const hsl = hexToHsl(color.hex)
  const rgba = hexToRgba(color.hex, 1)
  const textColor = getContrastColor(color.hex)

  const formats = {
    hex: color.hex,
    rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
    hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    rgba: `rgba(${rgba.r}, ${rgba.g}, ${rgba.b}, ${rgba.a})`,
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="color-card overflow-hidden opacity-0 hover:scale-105 transition-transform duration-300">
      <div className="h-40 relative group cursor-pointer" style={{ backgroundColor: color.hex }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-lg font-semibold" style={{ color: textColor }}>
            {color.hex.toUpperCase()}
          </span>
        </div>

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
          <Button
            size="icon"
            variant="secondary"
            className="opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => onRemove(index)}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="absolute top-2 right-2">
          <label className="cursor-pointer">
            <Input
              type="color"
              value={color.hex}
              onChange={(e) => onColorChange(index, e.target.value)}
              className="w-0 h-0 opacity-0 absolute"
            />
            <div
              className="w-8 h-8 rounded-full backdrop-blur-sm flex items-center justify-center hover:scale-110 transition-transform border-2"
              style={{
                backgroundColor: `${color.hex}20`,
                borderColor: textColor,
              }}
            >
              <Pipette className="w-4 h-4" style={{ color: textColor }} />
            </div>
          </label>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <Tabs value={activeFormat} onValueChange={setActiveFormat} className="w-full">
          <TabsList className="grid grid-cols-4 w-full">
            <TabsTrigger value="hex" className="text-xs">
              HEX
            </TabsTrigger>
            <TabsTrigger value="rgb" className="text-xs">
              RGB
            </TabsTrigger>
            <TabsTrigger value="hsl" className="text-xs">
              HSL
            </TabsTrigger>
            <TabsTrigger value="rgba" className="text-xs">
              RGBA
            </TabsTrigger>
          </TabsList>

          {Object.entries(formats).map(([format, value]) => (
            <TabsContent key={format} value={format} className="mt-3">
              <div className="flex gap-2">
                <Input value={value} readOnly className="font-mono text-sm" />
                <Button size="icon" variant="outline" onClick={() => handleCopy(value)}>
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </Card>
  )
}
