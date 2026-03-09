import { ArrowRight } from "lucide-react"

export function PortfolioSection() {
  const projects = [
    {
      title: "eCovery - Physiotherapy App",
      description:
        "Full-featured Physiotherapy app delivering online therapy through live video sessions and structured lessons. Built with Flutter, Provider, Firebase Firestore/Auth/FCM, and localizely support.",
      tag: "Flutter / Firebase",
      logo: "",
      bgColor: "bg-[#6366F1]",
      illustration: "/images/studio-workspace.svg",
      link: "https://play.google.com/store/apps/details?id=de.ecovery.app&hl=en",
    },
    {
      title: "BetsBuddy - Sports Prediction",
      description:
        "Sports prediction platform that delivers intelligent match analysis based on detailed statistics. Built using BLoC (Cubit) and Freezed. Includes flexible in-app subscriptions across multi-sport architectures.",
      tag: "Flutter / BLoC",
      logo: "",
      bgColor: "bg-[#2F81F7]",
      illustration: "/images/venture-workspace.svg",
      link: "https://play.google.com/store/apps/details?id=com.app.bets_buddy",
    },
    {
      title: "FreeMe - Work Management",
      description:
        "Innovative work management app tailored for the film industry, streamlining operations and time tracking. Developed using GetX, GetStorage, Navigator shell routing, and Dio block workflows.",
      tag: "Flutter / GetX",
      logo: "",
      bgColor: "bg-[#FF6B6B]",
      illustration: "/images/studio-workspace.svg",
      link: "https://play.google.com/store/apps/details?id=com.thefreemeapp.freeme&hl=en",
    },
    {
      title: "Kicks on Fire",
      description:
        "Led design changes and feature integration on the Android native app. Utilized MVVM architecture, LiveData, and Retrofit. Refactored the app from MVC to MVVM, enabling Android 12 compatibility.",
      tag: "Native Android / Kotlin",
      logo: "",
      bgColor: "bg-[#FDB927]",
      illustration: "/images/venture-workspace.svg",
      link: "https://play.google.com/store/apps/details?id=com.kicksonfire.android&hl=en_US",
    },
    {
      title: "DryAds - AI Assistant",
      description:
        "AI-powered assistant app for trekkers and jungle explorers. Integrated ChatGPT API for conversational features, Google ML Kit for image insights, and Firebase for secure authentication and database management.",
      tag: "Flutter / AI / ML Kit",
      logo: "",
      bgColor: "bg-[#10B981]",
      illustration: "/images/studio-workspace.svg",
      link: "https://play.google.com/store/apps/details?id=com.ruckup_dryads.app&hl=en",
    },
  ]

  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Take a look at my <br />
            <span className="bg-[#FFC224] text-black px-3 py-1 inline-block">design portfolio</span>
          </h2>
        </div>

        <div className="space-y-8 mb-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group grid md:grid-cols-2 bg-white border-[3px] border-black rounded-[32px] overflow-hidden hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              <div className="p-6 md:p-12 flex flex-col justify-center bg-white">
                <div className="flex items-center gap-3 mb-6">
                  <img
                    src={project.logo || "/placeholder.svg"}
                    alt={`${project.title} logo`}
                    width={120}
                    height={32}
                    className="h-6 md:h-8 w-auto"
                  />
                </div>

                <span className="inline-block bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6 w-fit">
                  {project.tag}
                </span>

                <h3 className="text-xl md:text-[28px] font-bold mb-4 leading-tight md:leading-[40px] text-[#0B0B0B]">
                  {project.title}
                </h3>

                <p className="text-base md:text-[18px] text-[#393939] mb-8 leading-relaxed md:leading-[30px] font-medium">
                  {project.description}
                </p>

                <a
                  href="#"
                  className="flex items-center gap-2 font-semibold text-[#0B0B0B] hover:gap-3 transition-all text-sm md:text-base"
                >
                  View case study
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className={`${project.bgColor} relative overflow-hidden min-h-[250px] md:min-h-[500px]`}>
                <img
                  src={project.illustration || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full absolute top-0 left-0 object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button className="bg-black text-white px-6 md:px-8 py-4 md:py-5 rounded-[12px] font-semibold hover:bg-gray-900 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto text-sm md:text-base">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            Browse all portfolio
          </button>
        </div>
      </div>
    </section>
  )
}
