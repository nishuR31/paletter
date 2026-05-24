"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { PaletteGenerator } from "@/components/palette-generator"
import { PaletteDisplay } from "@/components/palette-display"
import { ExportPanel } from "@/components/export-panel"
import { TryOutMode } from "@/components/try-out-mode"
import { BackgroundPattern } from "@/components/background-pattern"
import { PaletteLibrary } from "@/components/palette-library"
import { Footer } from "@/components/footer"
import { useToast } from "@/components/toast-provider"
import { generatePaletteFromColor, type ColorScheme } from "@/lib/color-utils"
import type { ColorPalette } from "@/lib/types"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkles, Wand2 } from "lucide-react"

export default function Home() {
  const [baseColor, setBaseColor] = useState("#3b82f6")
  const [colorScheme, setColorScheme] = useState<ColorScheme>("analogous")
  const [palette, setPalette] = useState<ColorPalette>([])
  const [showTryOut, setShowTryOut] = useState(false)
  const [activeTab, setActiveTab] = useState("library")
  const { showToast } = useToast()

  useEffect(() => {
    setPalette(generatePaletteFromColor(baseColor, colorScheme))
  }, [])

  const handleGenerateNew = (newBaseColor: string, scheme: ColorScheme) => {
    setPalette(generatePaletteFromColor(newBaseColor, scheme))
    showToast("Palette generated successfully!", "success")
  }

  const handleColorChange = (index: number, newColor: string) => {
    const newPalette = [...palette]
    newPalette[index] = { ...newPalette[index], hex: newColor }
    setPalette(newPalette)
    showToast("Color updated", "info")
  }

  const handleRemoveColor = (index: number) => {
    setPalette(palette.filter((_, i) => i !== index))
    showToast("Color removed", "info")
  }

  const handleAddColor = () => {
    if (palette.length < 10) {
      const newColor = generatePaletteFromColor(baseColor, colorScheme)[0]
      setPalette([...palette, newColor])
      showToast("Color added", "success")
    } else {
      showToast("Maximum 10 colors allowed", "error")
    }
  }

  const handleSelectPalette = (newPalette: ColorPalette) => {
    setPalette(newPalette)
    setActiveTab("generator")
    showToast("Professional palette loaded!", "success")
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      <BackgroundPattern />

      <div className="relative z-10 flex-1">
        <Header />

        <main className="container mx-auto px-4 py-8 max-w-7xl">
          <div className="text-center mb-12 space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
              Color Palette Studio v2
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Professional color palettes, advanced generation tools, and seamless export options for designers and
              developers.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 h-12">
              <TabsTrigger value="library" className="gap-2">
                <Sparkles className="w-4 h-4" />
                Professional Palettes
              </TabsTrigger>
              <TabsTrigger value="generator" className="gap-2">
                <Wand2 className="w-4 h-4" />
                Custom Generator
              </TabsTrigger>
            </TabsList>

            <TabsContent value="library" className="space-y-8">
              <PaletteLibrary onSelectPalette={handleSelectPalette} />
            </TabsContent>

            <TabsContent value="generator" className="space-y-6">
              <PaletteGenerator
                onGenerate={handleGenerateNew}
                onAddColor={handleAddColor}
                onToggleTryOut={() => setShowTryOut(!showTryOut)}
                showTryOut={showTryOut}
                baseColor={baseColor}
                onBaseColorChange={setBaseColor}
                colorScheme={colorScheme}
                onSchemeChange={setColorScheme}
              />

              <PaletteDisplay palette={palette} onColorChange={handleColorChange} onRemoveColor={handleRemoveColor} />

              {showTryOut && (
                <div className="mt-4">
                  <TryOutMode palette={palette} />
                </div>
              )}

              <div className="mt-4">
                <ExportPanel palette={palette} />
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      <Footer />
    </div>
  )
}
