export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Professional Summary</h2>
            <div className="w-12 h-1 bg-primary"></div>
          </div>

          <div className="max-w-4xl">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Results-driven Full Stack Web Developer with expertise in the MERN stack (MongoDB, Express.js, React,
              Node.js). Skilled in building fast, responsive, and scalable applications using React, TailwindCSS (with
              DaisyUI), and efficient backends with Node.js & Express.js. Experienced in real-time data handling,
              Firebase authentication, and secure deployments. Passionate about developing dynamic platforms for modern
              business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Frontend Development</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Building responsive, accessible user interfaces with React, HTML5, CSS3, and modern styling frameworks
                like TailwindCSS and DaisyUI.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Backend Development</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Developing robust server-side applications with Node.js, Express.js, REST APIs, and JWT authentication
                for secure user management.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Database & Deployment</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Working with MongoDB for data storage, Firebase for authentication, and deploying applications to
                platforms like Vercel and Firebase.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
