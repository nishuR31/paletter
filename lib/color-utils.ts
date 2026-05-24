import type { ColorPalette, RGB, HSL, RGBA } from "./types"

export function generateRandomColor(): string {
  return (
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0")
  )
}

export function generateRandomPalette(count: number): ColorPalette {
  return Array.from({ length: count }, () => ({
    hex: generateRandomColor(),
  }))
}

export function hexToRgb(hex: string): RGB {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: Number.parseInt(result[1], 16),
        g: Number.parseInt(result[2], 16),
        b: Number.parseInt(result[3], 16),
      }
    : { r: 0, g: 0, b: 0 }
}

export function hexToHsl(hex: string): HSL {
  const { r, g, b } = hexToRgb(hex)
  const rNorm = r / 255
  const gNorm = g / 255
  const bNorm = b / 255

  const max = Math.max(rNorm, gNorm, bNorm)
  const min = Math.min(rNorm, gNorm, bNorm)
  let h = 0
  let s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)

    switch (max) {
      case rNorm:
        h = ((gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0)) / 6
        break
      case gNorm:
        h = ((bNorm - rNorm) / d + 2) / 6
        break
      case bNorm:
        h = ((rNorm - gNorm) / d + 4) / 6
        break
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  }
}

export function hexToRgba(hex: string, alpha: number): RGBA {
  const rgb = hexToRgb(hex)
  return { ...rgb, a: alpha }
}

export function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("")
}

export function hslToHex(h: number, s: number, l: number): string {
  const sNorm = s / 100
  const lNorm = l / 100

  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = lNorm - c / 2

  let r = 0
  let g = 0
  let b = 0

  if (h >= 0 && h < 60) {
    r = c
    g = x
    b = 0
  } else if (h >= 60 && h < 120) {
    r = x
    g = c
    b = 0
  } else if (h >= 120 && h < 180) {
    r = 0
    g = c
    b = x
  } else if (h >= 180 && h < 240) {
    r = 0
    g = x
    b = c
  } else if (h >= 240 && h < 300) {
    r = x
    g = 0
    b = c
  } else if (h >= 300 && h < 360) {
    r = c
    g = 0
    b = x
  }

  const rHex = Math.round((r + m) * 255)
  const gHex = Math.round((g + m) * 255)
  const bHex = Math.round((b + m) * 255)

  return rgbToHex(rHex, gHex, bHex)
}

export type ColorScheme =
  | "monochromatic"
  | "analogous"
  | "complementary"
  | "triadic"
  | "tetradic"
  | "split-complementary"

export function generatePaletteFromColor(baseColor: string, scheme: ColorScheme): ColorPalette {
  const hsl = hexToHsl(baseColor)
  const colors: ColorPalette = []

  switch (scheme) {
    case "monochromatic":
      // Same hue, varied lightness and saturation for visual interest
      colors.push({ hex: hslToHex(hsl.h, hsl.s, 20) }) // Very dark
      colors.push({ hex: hslToHex(hsl.h, Math.max(hsl.s - 15, 40), 40) }) // Dark
      colors.push({ hex: baseColor }) // Base
      colors.push({ hex: hslToHex(hsl.h, Math.max(hsl.s - 20, 30), 70) }) // Light
      colors.push({ hex: hslToHex(hsl.h, Math.max(hsl.s - 30, 20), 90) }) // Very light
      break

    case "analogous":
      // Adjacent colors with varied lightness for distinction
      colors.push({ hex: hslToHex((hsl.h - 30 + 360) % 360, Math.min(hsl.s + 10, 90), 35) })
      colors.push({ hex: hslToHex((hsl.h - 15 + 360) % 360, hsl.s, 50) })
      colors.push({ hex: baseColor })
      colors.push({ hex: hslToHex((hsl.h + 15) % 360, hsl.s, 65) })
      colors.push({ hex: hslToHex((hsl.h + 30) % 360, Math.min(hsl.s + 10, 90), 80) })
      break

    case "complementary":
      // Opposite colors with varied shades for both
      const compHue = (hsl.h + 180) % 360
      colors.push({ hex: hslToHex(hsl.h, hsl.s, 25) }) // Dark base
      colors.push({ hex: hslToHex(hsl.h, Math.max(hsl.s - 10, 50), 45) }) // Medium base
      colors.push({ hex: baseColor }) // Base
      colors.push({ hex: hslToHex(compHue, Math.min(hsl.s + 10, 85), 55) }) // Medium complement
      colors.push({ hex: hslToHex(compHue, hsl.s, 75) }) // Light complement
      break

    case "triadic":
      // Three distinct colors with varied lightness
      const tri1 = (hsl.h + 120) % 360
      const tri2 = (hsl.h + 240) % 360
      colors.push({ hex: hslToHex(hsl.h, hsl.s, 40) }) // Base dark
      colors.push({ hex: baseColor }) // Base
      colors.push({ hex: hslToHex(tri1, Math.min(hsl.s + 5, 80), 55) }) // Second color
      colors.push({ hex: hslToHex(tri2, Math.min(hsl.s + 5, 80), 60) }) // Third color
      colors.push({ hex: hslToHex(hsl.h, Math.max(hsl.s - 20, 40), 80) }) // Base light
      break

    case "tetradic":
      // Four distinct colors in rectangle formation
      colors.push({ hex: hslToHex(hsl.h, hsl.s, 35) }) // Base dark
      colors.push({ hex: baseColor }) // Base
      colors.push({ hex: hslToHex((hsl.h + 90) % 360, Math.min(hsl.s + 10, 85), 55) }) // 90° color
      colors.push({ hex: hslToHex((hsl.h + 180) % 360, hsl.s, 65) }) // Complement
      colors.push({ hex: hslToHex((hsl.h + 270) % 360, Math.min(hsl.s + 10, 85), 75) }) // 270° color
      break

    case "split-complementary":
      // Base + two colors adjacent to complement
      const splitComp1 = (hsl.h + 150) % 360
      const splitComp2 = (hsl.h + 210) % 360
      colors.push({ hex: hslToHex(hsl.h, hsl.s, 30) }) // Base dark
      colors.push({ hex: baseColor }) // Base
      colors.push({ hex: hslToHex(splitComp1, Math.min(hsl.s + 15, 90), 55) }) // Split 1
      colors.push({ hex: hslToHex(splitComp2, Math.min(hsl.s + 15, 90), 60) }) // Split 2
      colors.push({ hex: hslToHex(hsl.h, Math.max(hsl.s - 25, 35), 85) }) // Base light
      break
  }

  return colors
}

export function getContrastColor(hexColor: string): string {
  const rgb = hexToRgb(hexColor)
  // Calculate relative luminance
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255
  // Return black for light backgrounds, white for dark backgrounds
  return luminance > 0.5 ? "#000000" : "#ffffff"
}
