"use client"

import { useState } from "react"
import { Download, Code, FileJson, FileCode, Copy, Check } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/toast-provider"
import { exportAsCSS, exportAsJSON, exportAsSCSS, exportAsTailwind, exportAsJavaScript } from "@/lib/export-utils"
import type { ColorPalette } from "@/lib/types"

interface ExportPanelProps {
  palette: ColorPalette
}

export function ExportPanel({ palette }: ExportPanelProps) {
  const [exportFormat, setExportFormat] = useState("css")
  const [copied, setCopied] = useState(false)
  const { showToast } = useToast()

  const exportFormats = {
    css: { label: "CSS Variables", icon: FileCode, fn: exportAsCSS },
    scss: { label: "SCSS", icon: FileCode, fn: exportAsSCSS },
    json: { label: "JSON", icon: FileJson, fn: exportAsJSON },
    tailwind: { label: "Tailwind Config", icon: Code, fn: exportAsTailwind },
    js: { label: "JavaScript", icon: Code, fn: exportAsJavaScript },
  }

  const currentExport = exportFormats[exportFormat as keyof typeof exportFormats]
  const exportedCode = currentExport.fn(palette)

  const handleDownload = () => {
    const extensions = { css: "css", scss: "scss", json: "json", tailwind: "js", js: "js" }
    const ext = extensions[exportFormat as keyof typeof extensions]
    const blob = new Blob([exportedCode], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `palette.${ext}`
    a.click()
    URL.revokeObjectURL(url)
    showToast(`Palette downloaded as ${ext.toUpperCase()}`, "success")
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(exportedCode)
    setCopied(true)
    showToast("Code copied to clipboard!", "success")
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label className="text-lg font-semibold">Export Palette</Label>
          <div className="flex gap-2">
            <Button onClick={handleCopy} variant="outline" size="sm">
              {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              {copied ? "Copied!" : "Copy Code"}
            </Button>
            <Button onClick={handleDownload} size="sm">
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        </div>

        <Tabs value={exportFormat} onValueChange={setExportFormat}>
          <TabsList className="grid grid-cols-5 w-full">
            {Object.entries(exportFormats).map(([key, { label, icon: Icon }]) => (
              <TabsTrigger key={key} value={key} className="gap-2">
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.keys(exportFormats).map((key) => (
            <TabsContent key={key} value={key} className="mt-4">
              <pre className="bg-secondary/50 p-4 rounded-lg overflow-x-auto text-sm font-mono max-h-96 overflow-y-auto">
                <code>{exportedCode}</code>
              </pre>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </Card>
  )
}
