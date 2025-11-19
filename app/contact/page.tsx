import { Header } from "@/components/header"
import { Contact } from "@/components/contact"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <Contact />
      </main>
    </div>
  )
}
