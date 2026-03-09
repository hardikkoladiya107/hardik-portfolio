import { User } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AboutSection() {
  return (
    <section className="container mx-auto px-4 py-16 md:py-32">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="flex justify-center">
          <div className="relative w-full max-w-lg aspect-square border-[4px] border-black rounded-full overflow-hidden bg-[#FF6B6B] shadow-[-8px_8px_0px_0px_rgba(0,0,0,1)]">
            <img src="/images/about-me.svg" alt="About me illustration" className="w-full h-full absolute top-0 left-0 object-cover" />
          </div>
        </div>

        <div className="space-y-6 md:space-y-8">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Here is my <span className="bg-[#2F81F7] text-white px-3 py-1 inline-block">background</span>
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              I specialize in taking complex requirements and turning them into seamless mobile experiences.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-5 h-5 bg-[#6366F1] border-2 border-black rounded-[5px] shrink-0 mt-1"></div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2">4+ years of experience</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  Proven track record of delivering high-quality Flutter and Android applications, improving crash-free rates, and leading technical discovery phases.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-5 h-5 bg-[#FF6B7A] border-2 border-black rounded-[5px] shrink-0 mt-1"></div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2">Education & Skills</h3>
                <p className="text-gray-600 text-sm md:text-base mb-2">
                  <span className="font-semibold text-black">BCA</span> - Sardar Patel University (CGPA 8.4)
                </p>
                <p className="text-gray-600 text-sm md:text-base">
                  <span className="font-semibold text-black">Tech Stack:</span> Dart, Java, Kotlin, Flutter (BLoC, GetX), Android (MVVM), Firebase, SQLite, RESTful APIs, and Google ML Kit.
                </p>
              </div>
            </div>
          </div>

          <Button className="bg-[#0B0B0B] text-white hover:bg-black/90 rounded-lg py-5 px-8 md:py-[22px] md:px-[62px] text-base md:text-lg font-semibold h-auto w-full sm:w-auto sm:min-w-[240px]">
             <a href="https://linkedin.com/in/hardik-koladiya/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
               <User className="w-5 h-5" />
               View LinkedIn
             </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
