import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  return (
    <div className="container mx-auto px-4 pt-8 pb-4">
      <nav className="flex items-center justify-between bg-white border-4 border-black rounded-xl px-5 py-3 max-w-4xl mx-auto shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#2F81F7] border-2 border-black rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl">
            H
          </div>
          <span className="font-bold text-xl hidden sm:block">Hardik Koladiya</span>
        </div>

        <div className="hidden md:flex items-center gap-8 flex-1 justify-center">
          <a href="#home" className="text-[18px] font-bold leading-[20px] hover:text-[#2F81F7] transition-colors">
            Home
          </a>
          <a href="#about" className="text-[18px] font-bold leading-[20px] hover:text-[#2F81F7] transition-colors">
            About
          </a>
          <a href="#portfolio" className="text-[18px] font-bold leading-[20px] hover:text-[#2F81F7] transition-colors">
            Portfolio
          </a>
          <a href="#experience" className="text-[18px] font-bold leading-[20px] hover:text-[#2F81F7] transition-colors">
            Experience
          </a>
        </div>

        <Button className="bg-black text-white hover:bg-black/90 rounded-lg px-6 h-12 flex-shrink-0 font-bold whitespace-nowrap">
          <a href="mailto:Hardikkoladiya107@gmail.com" className="flex items-center gap-2">
            <Mail className="w-5 h-5" />
            <span className="hidden sm:inline">Hire Me</span>
          </a>
        </Button>
      </nav>
    </div>
  )
}
