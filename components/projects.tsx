import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Bistro Boss Restaurant",
    description:
      "Developed role-based dashboards for users and admins with real-time statistics and data visualization. Optimized backend with MongoDB aggregate queries to track orders, revenue, and category insights.",
    technologies: ["React", "Node.js", "MongoDB", "Express.js", "Firebase", "TailwindCSS"],
    liveUrl: "https://bistro-boss-8f75b.web.app",
    clientRepo: "https://github.com/ratanchowdhury360/bistro-boss-restaurant-client.git",
    serverRepo: "https://github.com/ratanchowdhury360/bistro-boss-restaurant-server.git",
    features: [
      "Role-based authentication and dashboards",
      "Real-time statistics and data visualization",
      "MongoDB aggregate queries for insights",
      "Secure payment integration",
      "Responsive design with TailwindCSS",
    ],
  },
  {
    title: "Crowdfunding Platform for Startups",
    description:
      "Developed and deployed a web-based crowdfunding platform connecting entrepreneurs with investors. Features role-based authentication and comprehensive dashboards for all user types.",
    technologies: ["React", "Node.js", "MongoDB", "Express.js", "JWT", "Google Auth"],
    liveUrl: "https://crowdfunding-platform-firebase.web.app/",
    clientRepo: "https://github.com/ratanchowdhury360/crowdfunding-platform-for-startups.git",
    //serverRepo: "#",
    features: [
      "Multi-role authentication system",
      "Entrepreneur project management",
      "Investor portfolio tracking",
      "Admin monitoring dashboard",
      "Google OAuth integration",
      "Secure transaction handling",
    ],
  },
  {
    title: "PH Tube Code",
    description:
      "Built a modern video streaming application with advanced filtering and search capabilities. Implemented dynamic API data rendering with smooth user interactions and responsive design for optimal viewing experience.",
    technologies: ["JavaScript", "HTML5", "CSS3", "REST API", "Responsive Design", "DOM Manipulation"],
    liveUrl: "https://ph-tube-code-ten.vercel.app/",
    clientRepo: "https://github.com/ratanchowdhury360/ph-tube.git",
    serverRepo: null,
    features: [
      "Dynamic category filtering system",
      "Real-time search functionality",
      "Interactive video player with modals",
      "Loading states and spinners for better UX",
      "Conditional UI rendering based on data",
      "Clean JavaScript architecture for scalability",
      "Fully responsive design across devices",
    ],
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Key Projects</h2>
            <div className="w-12 h-1 bg-primary"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">{project.title}</CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <h4 className="font-medium text-foreground">Key Features:</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-foreground">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 text-xs bg-primary/10 text-primary rounded border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4">
                    <Button size="sm" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.clientRepo} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        {project.serverRepo ? "Client" : "GitHub"}
                      </a>
                    </Button>
                    {project.serverRepo && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.serverRepo} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-2" />
                          Server
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
