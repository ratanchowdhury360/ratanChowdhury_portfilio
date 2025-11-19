import { Header } from "@/components/header"
import { Skills } from "@/components/skills"

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <Skills />
      </main>
    </div>
  )
}
