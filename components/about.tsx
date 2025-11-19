export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">About Me</h2>
              <div className="w-12 h-1 bg-primary"></div>
            </div>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Results-driven Full Stack Web Developer with expertise in the MERN stack (MongoDB, Express.js, React,
                Node.js). I specialize in building fast, responsive, and scalable applications using React, TailwindCSS
                (with DaisyUI), and efficient backends with Node.js & Express.js.
              </p>

              <p>
                Experienced in real-time data handling, Firebase authentication, and secure deployments. I'm passionate
                about developing dynamic platforms for modern business needs and creating user experiences that are both
                beautiful and functional.
              </p>

              <p>
                I've completed comprehensive web development training through Programming Hero, where I mastered modern
                JavaScript, React fundamentals, and full-stack development principles. This intensive program provided
                me with hands-on experience in building real-world applications and industry best practices.
              </p>

              <p>
                Currently pursuing my Bachelor's degree in Computer Science and Engineering at Green University of Bangladesh.
                {/* Bangladesh, where I maintain a CGPA of /4.00 with a specialization in Full Stack Web Development. */}
               
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-foreground">Education</h3>

              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="font-medium text-foreground">
                    Bachelor of Science in Computer Science and Engineering
                  </h4>
                  <p className="text-sm text-primary">Green University of Bangladesh, Purbachal</p>
                  {/* <p className="text-sm text-muted-foreground">2022 – Present  | CGPA: /4.00</p> */}
                  <p className="text-sm text-muted-foreground">2022 – Present </p>
                  <p className="text-sm text-muted-foreground">
                    Focus Areas: React Development, REST APIs, Firebase Integration, MongoDB, Express.js, Scalable Web
                    Applications
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-foreground">Higher Secondary Certificate (Science)</h4>
                  <p className="text-sm text-primary">Sanarpar Rowshan Ara Degree College, Narayanganj</p>
                  {/* <p className="text-sm text-muted-foreground">2018 – 2020 | GPA: /5.00</p> */}
                  <p className="text-sm text-muted-foreground">2018 – 2020 </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-foreground">Web Development Course</h4>
                  <p className="text-sm text-primary">Programming Hero</p>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive full-stack development training covering JavaScript, React, Node.js, and modern web
                    technologies
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-foreground">Future Learning Goals</h3>

              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Continuously expanding my skill set to stay current with modern web development trends:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>TypeScript for enhanced type safety and developer experience</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Next.js for server-side rendering and full-stack applications</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Redux for advanced state management in complex applications</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Advanced backend technologies and microservices architecture</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-foreground">Achievements</h3>

              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    Delivered 3+ full stack projects (React, Node.js, MongoDB, Firebase) from development to deployment
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    Built and optimized responsive websites for small businesses as a freelance frontend developer
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Created custom UI components with React & Tailwind, enhancing branding and usability</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    Applied real-time features and database integration to solve real-world problems in personal
                    projects
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
