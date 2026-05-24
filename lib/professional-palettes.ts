export interface ProfessionalPalette {
  id: string
  name: string
  description: string
  category: string
  colors: string[]
  tags: string[]
}

export const professionalPalettes: ProfessionalPalette[] = [
  // Material Design
  {
    id: "material-blue",
    name: "Material Blue",
    description: "Google's Material Design primary blue palette",
    category: "Material Design",
    colors: ["#E3F2FD", "#90CAF9", "#42A5F5", "#1E88E5", "#1565C0"],
    tags: ["blue", "material", "google", "modern"],
  },
  {
    id: "material-purple",
    name: "Material Purple",
    description: "Material Design deep purple palette",
    category: "Material Design",
    colors: ["#EDE7F6", "#B39DDB", "#7E57C2", "#5E35B1", "#4527A0"],
    tags: ["purple", "material", "elegant"],
  },
  {
    id: "material-teal",
    name: "Material Teal",
    description: "Material Design teal palette",
    category: "Material Design",
    colors: ["#E0F2F1", "#80CBC4", "#26A69A", "#00897B", "#00695C"],
    tags: ["teal", "material", "fresh"],
  },

  // Tailwind CSS
  {
    id: "tailwind-slate",
    name: "Tailwind Slate",
    description: "Tailwind CSS slate gray palette",
    category: "Tailwind CSS",
    colors: ["#F8FAFC", "#CBD5E1", "#64748B", "#334155", "#0F172A"],
    tags: ["gray", "tailwind", "neutral"],
  },
  {
    id: "tailwind-sky",
    name: "Tailwind Sky",
    description: "Tailwind CSS sky blue palette",
    category: "Tailwind CSS",
    colors: ["#F0F9FF", "#7DD3FC", "#38BDF8", "#0284C7", "#075985"],
    tags: ["blue", "tailwind", "bright"],
  },
  {
    id: "tailwind-rose",
    name: "Tailwind Rose",
    description: "Tailwind CSS rose palette",
    category: "Tailwind CSS",
    colors: ["#FFF1F2", "#FDA4AF", "#FB7185", "#E11D48", "#9F1239"],
    tags: ["red", "tailwind", "vibrant"],
  },

  // Brand Inspired
  {
    id: "spotify",
    name: "Spotify Vibes",
    description: "Inspired by Spotify's bold green aesthetic",
    category: "Brand Inspired",
    colors: ["#F0FDF4", "#86EFAC", "#1DB954", "#15803D", "#14532D"],
    tags: ["green", "brand", "music"],
  },
  {
    id: "twitter",
    name: "Twitter Blue",
    description: "Classic Twitter blue palette",
    category: "Brand Inspired",
    colors: ["#EFF6FF", "#93C5FD", "#1DA1F2", "#1D4ED8", "#1E3A8A"],
    tags: ["blue", "brand", "social"],
  },
  {
    id: "github",
    name: "GitHub Dark",
    description: "GitHub's dark mode color scheme",
    category: "Brand Inspired",
    colors: ["#F6F8FA", "#8B949E", "#58A6FF", "#238636", "#0D1117"],
    tags: ["dark", "brand", "developer"],
  },

  // Nature Inspired
  {
    id: "sunset",
    name: "Sunset Glow",
    description: "Warm sunset colors",
    category: "Nature",
    colors: ["#FFF7ED", "#FDBA74", "#F97316", "#DC2626", "#7C2D12"],
    tags: ["orange", "warm", "nature"],
  },
  {
    id: "ocean",
    name: "Ocean Depths",
    description: "Deep ocean blues and teals",
    category: "Nature",
    colors: ["#ECFEFF", "#67E8F9", "#06B6D4", "#0E7490", "#164E63"],
    tags: ["blue", "teal", "nature", "calm"],
  },
  {
    id: "forest",
    name: "Forest Green",
    description: "Rich forest greens",
    category: "Nature",
    colors: ["#F0FDF4", "#86EFAC", "#22C55E", "#15803D", "#14532D"],
    tags: ["green", "nature", "fresh"],
  },
  {
    id: "lavender",
    name: "Lavender Fields",
    description: "Soft lavender and purple tones",
    category: "Nature",
    colors: ["#FAF5FF", "#D8B4FE", "#A855F7", "#7E22CE", "#581C87"],
    tags: ["purple", "nature", "soft"],
  },

  // Modern UI
  {
    id: "neon-cyber",
    name: "Neon Cyber",
    description: "Cyberpunk neon colors",
    category: "Modern UI",
    colors: ["#FDF4FF", "#E879F9", "#A21CAF", "#701A75", "#4A044E"],
    tags: ["neon", "modern", "vibrant"],
  },
  {
    id: "minimal-mono",
    name: "Minimal Mono",
    description: "Clean monochromatic palette",
    category: "Modern UI",
    colors: ["#FFFFFF", "#E5E7EB", "#9CA3AF", "#374151", "#111827"],
    tags: ["gray", "minimal", "clean"],
  },
  {
    id: "pastel-dream",
    name: "Pastel Dream",
    description: "Soft pastel colors",
    category: "Modern UI",
    colors: ["#FEF3C7", "#FED7AA", "#FCA5A5", "#C4B5FD", "#A5F3FC"],
    tags: ["pastel", "soft", "colorful"],
  },

  // Professional
  {
    id: "corporate-blue",
    name: "Corporate Blue",
    description: "Professional corporate blue palette",
    category: "Professional",
    colors: ["#EFF6FF", "#BFDBFE", "#3B82F6", "#1E40AF", "#1E3A8A"],
    tags: ["blue", "professional", "corporate"],
  },
  {
    id: "elegant-navy",
    name: "Elegant Navy",
    description: "Sophisticated navy and gold",
    category: "Professional",
    colors: ["#FEF3C7", "#FCD34D", "#1E3A8A", "#1E293B", "#0F172A"],
    tags: ["navy", "gold", "elegant"],
  },
  {
    id: "modern-tech",
    name: "Modern Tech",
    description: "Tech startup aesthetic",
    category: "Professional",
    colors: ["#F0FDFA", "#5EEAD4", "#14B8A6", "#0F766E", "#134E4A"],
    tags: ["teal", "tech", "modern"],
  },

  // Vibrant
  {
    id: "rainbow-pop",
    name: "Rainbow Pop",
    description: "Vibrant rainbow colors",
    category: "Vibrant",
    colors: ["#FEF08A", "#FB923C", "#F43F5E", "#A855F7", "#3B82F6"],
    tags: ["colorful", "vibrant", "rainbow"],
  },
  {
    id: "candy-shop",
    name: "Candy Shop",
    description: "Sweet candy colors",
    category: "Vibrant",
    colors: ["#FECACA", "#FCA5A5", "#FB7185", "#EC4899", "#DB2777"],
    tags: ["pink", "vibrant", "sweet"],
  },
]

export const categories = Array.from(new Set(professionalPalettes.map((p) => p.category)))
