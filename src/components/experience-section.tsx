import { FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ExperienceSection() {
  const experiences = [
    {
      period: "10/2022 - Present",
      title: "Sr. Mobile Application Developer",
      company: "Codonnier Solution | Surat, India",
      description:
        "Spearheaded development of 4 large-scale mobile apps using Flutter and native Android. Migrated MVC to MVVM, improving crash-free rates from 90% to 99% via Firebase Crashlytics.",
      icon: "/images/company.png", // Keeping generic icon for now
    },
    {
      period: "07/2021 - 10/2022",
      title: "Jr. Flutter Developer",
      company: "Unikwork Systems",
      description:
        "Collaborated on 3 mid-size Android/Flutter apps using MVVM. Integrated RESTful APIs and SQLite, and introduced RxDart/GetX for advanced state routing.",
      icon: "/images/agency.png",
    },
    {
      period: "07/2020 - 07/2021",
      title: "Jr. Flutter Developer",
      company: "CruxTab Technologies",
      description:
        "Implemented 2 medium to complex Android & Flutter apps. Managed state using GetX and Provider, and developed a strong understanding of Android SDK patterns like MVVM and MVC.",
      icon: "/images/startup.png",
    },
  ]

  return (
    <section className="bg-black py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div className="text-white pt-0 md:pt-12 md:sticky md:top-12 self-start">
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-6 md:mb-8 leading-[1.3]">
              Take a look at my <span className="bg-[#6366F1] text-white px-3 py-1 inline-block">past experience</span>
            </h2>
            <p className="text-gray-400 mb-8 md:mb-10 leading-relaxed text-base md:text-lg">
              Eu pellentesque arcu ornare velit faucibus egestas gravida sed in purus enim molestie gravida imperdiet
              integer.
            </p>
            <Button className="bg-white text-black hover:bg-gray-50 rounded-lg py-5 px-8 md:py-[22px] md:px-[62px] text-base md:text-lg font-semibold h-auto w-full sm:w-auto sm:min-w-[240px]">
              <a href="https://linkedin.com/in/hardik-koladiya/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                See LinkedIn Profile
              </a>
            </Button>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-white border-4 border-black rounded-3xl min-h-[220px] md:min-h-[240px]">
                <div className="flex items-center justify-between mb-4 md:mb-6 pt-6 md:pt-8 px-6 md:px-8">
                  <div className="text-base md:text-[22px] leading-tight md:leading-[34px] font-bold text-[#0B0B0B]">
                    {exp.period}
                  </div>
                  <div className="rounded-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <img
                      src={exp.icon || "/placeholder.svg"}
                      alt={exp.title}
                      width={48}
                      height={48}
                      className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 rounded-full"
                    />
                  </div>
                </div>

                <div className="border-t-[3px] border-black mb-4 md:mb-6"></div>

                <div className="px-6 md:px-8 pb-6 md:pb-8">
                  <h3 className="text-xl md:text-[28px] leading-tight md:leading-[40px] font-bold text-[#0B0B0B] mb-1">
                    {exp.title}
                  </h3>
                  <div className="font-semibold text-[#6366F1] mb-3">{exp.company}</div>
                  <p className="text-[#393939] text-base md:text-[18px] leading-relaxed md:leading-[30px]">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
