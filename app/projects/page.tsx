import { Header } from "@/components/header"
import { Projects } from "@/components/projects"

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <Projects />
      </main>
    </div>
  )
}
