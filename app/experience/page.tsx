import { Header } from "@/components/header"
import { Experience } from "@/components/experience"

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <Experience />
      </main>
    </div>
  )
}
