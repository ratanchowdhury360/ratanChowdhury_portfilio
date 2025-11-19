import { Header } from "@/components/header"
import { About } from "@/components/about"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <About />
      </main>
    </div>
  )
}
