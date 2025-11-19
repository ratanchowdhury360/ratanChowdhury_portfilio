import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Phone,  Facebook } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Main content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance">
                Md. Ratan Chowdhury
              </h1>
              <h2 className="text-xl sm:text-2xl text-primary font-medium">Full Stack Web Developer (MERN)</h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                I build accessible, pixel-perfect digital experiences for the web using modern technologies like React,
                Node.js, and MongoDB.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button asChild className="bg-primary hover:bg-primary/90">
                <a href="#contact">Get In Touch</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="#projects">View Projects</a>
              </Button>
            </div>

            {/* Contact info */}
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
              <a
                href="mailto:ratanchowdhury169@gmail.com"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" />
                ratanchowdhury169@gmail.com
              </a>
              <a href="tel:+8801855745064" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="h-4 w-4" />
                +880 1855 745064
              </a>
            </div>

            {/* Social links */}
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" asChild>
                <a href="https://github.com/ratanchowdhury360" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.linkedin.com/in/ratanchowdhury360/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.facebook.com/ratanchowdhury360" target="_blank" rel="noopener noreferrer">
                  <Facebook className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Right side - Navigation */}
          <div className="lg:justify-self-end">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-px bg-primary"></div>
                  <span className="text-sm uppercase tracking-wider text-muted-foreground">About</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-px bg-muted-foreground/30"></div>
                  <span className="text-sm uppercase tracking-wider text-muted-foreground">Experience</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-px bg-muted-foreground/30"></div>
                  <span className="text-sm uppercase tracking-wider text-muted-foreground">Projects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
