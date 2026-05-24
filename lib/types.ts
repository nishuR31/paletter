export interface Color {
  hex: string
  name?: string
}

export type ColorPalette = Color[]

export interface RGB {
  r: number
  g: number
  b: number
}

export interface HSL {
  h: number
  s: number
  l: number
}

export interface RGBA extends RGB {
  a: number
}
