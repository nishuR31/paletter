import { Github, Twitter, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-card/50 backdrop-blur-sm mt-20">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <h3 className="font-bold text-lg">Color Palette Studio</h3>
            <p className="text-sm text-muted-foreground">
              Professional color palette generator with curated collections and advanced export options.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold">Features</h4>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>Professional Curated Palettes</li>
              <li>Color Theory Generation</li>
              <li>Multiple Export Formats</li>
              <li>Live Preview Mode</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold">Export Formats</h4>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>CSS Variables</li>
              <li>Tailwind Config</li>
              <li>JSON & JavaScript</li>
              <li>SCSS & SASS</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for designers and developers
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
