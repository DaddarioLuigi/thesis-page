import { HeroSection } from "@/components/hero-section"
import { ThesisInfo } from "@/components/thesis-info"
import { Footer } from "@/components/footer"
import { AcknowledgmentsWithAudio } from "@/components/acknowledgments-with-audio"
import { ThesisChatbot } from "@/components/thesis-chatbot"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <HeroSection />

      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            <AcknowledgmentsWithAudio />
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-80 shrink-0 flex flex-col gap-6">
            <ThesisInfo />
          </aside>
        </div>
      </main>

      <Footer />

      {/* Floating AI chatbot */}
      <ThesisChatbot />
    </div>
  )
}
