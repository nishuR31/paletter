import type { ColorPalette } from "./types"
import { hexToRgb, hexToHsl } from "./color-utils"

export function exportAsCSS(palette: ColorPalette): string {
  let css = ":root {\n"
  palette.forEach((color, index) => {
    css += `  --color-${index + 1}: ${color.hex};\n`
  })
  css += "}"
  return css
}

export function exportAsSCSS(palette: ColorPalette): string {
  let scss = "// Color Palette\n"
  palette.forEach((color, index) => {
    scss += `$color-${index + 1}: ${color.hex};\n`
  })
  return scss
}

export function exportAsJSON(palette: ColorPalette): string {
  const jsonObj = palette.reduce(
    (acc, color, index) => {
      const rgb = hexToRgb(color.hex)
      const hsl = hexToHsl(color.hex)
      acc[`color${index + 1}`] = {
        hex: color.hex,
        rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
        hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
      }
      return acc
    },
    {} as Record<string, any>,
  )

  return JSON.stringify(jsonObj, null, 2)
}

export function exportAsTailwind(palette: ColorPalette): string {
  let config = "module.exports = {\n  theme: {\n    extend: {\n      colors: {\n"
  palette.forEach((color, index) => {
    config += `        'palette-${index + 1}': '${color.hex}',\n`
  })
  config += "      },\n    },\n  },\n}"
  return config
}

export function exportAsJavaScript(palette: ColorPalette): string {
  let js = "export const palette = {\n"
  palette.forEach((color, index) => {
    const rgb = hexToRgb(color.hex)
    const hsl = hexToHsl(color.hex)
    js += `  color${index + 1}: {\n`
    js += `    hex: '${color.hex}',\n`
    js += `    rgb: { r: ${rgb.r}, g: ${rgb.g}, b: ${rgb.b} },\n`
    js += `    hsl: { h: ${hsl.h}, s: ${hsl.s}, l: ${hsl.l} },\n`
    js += `  },\n`
  })
  js += "};"
  return js
}
