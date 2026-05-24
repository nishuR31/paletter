"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { ColorPalette } from "@/lib/types"

interface TryOutModeProps {
  palette: ColorPalette
}

export function TryOutMode({ palette }: TryOutModeProps) {
  return (
    <div className="space-y-8">
      <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50">
        <h2 className="text-2xl font-bold mb-6">Preview Your Palette</h2>

        {/* Hero Section Preview */}
        <div className="rounded-lg p-12 mb-6 transition-colors" style={{ backgroundColor: palette[0]?.hex || "#000" }}>
          <h1 className="text-4xl font-bold mb-4" style={{ color: palette[4]?.hex || "#fff" }}>
            Your Amazing Product
          </h1>
          <p className="text-lg mb-6" style={{ color: palette[3]?.hex || "#fff" }}>
            Experience the future of design with our innovative solution
          </p>
          <div className="flex gap-4">
            <Button
              style={{
                backgroundColor: palette[1]?.hex || "#000",
                color: palette[4]?.hex || "#fff",
              }}
            >
              Get Started
            </Button>
            <Button
              variant="outline"
              style={{
                borderColor: palette[2]?.hex || "#000",
                color: palette[2]?.hex || "#000",
              }}
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Card Grid Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {palette.slice(0, 3).map((color, index) => (
            <div
              key={index}
              className="rounded-lg p-6 transition-transform hover:scale-105"
              style={{ backgroundColor: color.hex }}
            >
              <div className="w-12 h-12 rounded-full mb-4" style={{ backgroundColor: palette[4]?.hex || "#fff" }} />
              <h3 className="text-xl font-semibold mb-2" style={{ color: palette[4]?.hex || "#fff" }}>
                Feature {index + 1}
              </h3>
              <p style={{ color: palette[3]?.hex || "#fff" }}>Discover amazing capabilities with this feature</p>
            </div>
          ))}
        </div>

        {/* Button Variations */}
        <div className="mt-8 space-y-4">
          <h3 className="text-xl font-semibold mb-4">Button Variations</h3>
          <div className="flex flex-wrap gap-4">
            {palette.map((color, index) => (
              <Button
                key={index}
                style={{
                  backgroundColor: color.hex,
                  color: index < 2 ? palette[4]?.hex : palette[0]?.hex,
                }}
              >
                Button {index + 1}
              </Button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
