"use client";

const projects = [
  {
    title: "Destiny 4 NEET Platform",
    tags: ["Next.js", "EdTech", "Tailwind CSS"],
    result: "Premium Student Acquisition Portal",
    description: "A high-conversion landing page and student acquisition platform designed for specialized medical entrance exam mentorship.",
    color: "from-emerald/20 to-cyan/10",
    link: "https://academy-feelance.vercel.app",
  },
  {
    title: "FinTech Dashboard Overhaul",
    tags: ["Next.js", "Playwright", "CI/CD"],
    result: "Reduced bug escape rate by 87%",
    description: "Complete frontend rebuild with automated E2E testing pipeline. 200+ test cases running on every PR.",
    color: "from-cyan/20 to-emerald/10",
    link: "#",
  },
  {
    title: "SaaS Platform MVP",
    tags: ["React", "Node.js", "AWS"],
    result: "Launched in 6 weeks, raised $2M seed",
    description: "Rapid prototype to production for a Series-A startup. Full-stack development with real-time features.",
    color: "from-emerald/15 to-cyan/15",
    link: "#",
  },
  {
    title: "E-Commerce Automation Suite",
    tags: ["Cypress", "Selenium", "GitHub Actions"],
    result: "3x faster release cycles",
    description: "Automated 400+ regression tests across web and mobile. Integrated into CI/CD with Slack notifications.",
    color: "from-cyan/15 to-emerald/20",
    link: "#",
  },
];

export function WorkSection() {
  return (
    <section id="work" className="relative z-10 bg-background px-6 -mt-[35vh] pt-32 pb-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="h-[2px] w-8 bg-text" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-text">Selected Work</span>
          </div>
          <h2 className="font-heading text-[clamp(1.8rem,4vw,3rem)] font-black text-foreground">
            Results that <span className="text-accent">speak louder.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-8">
          {projects.map((project, i) => (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              key={project.title}
              className={`brutal-shadow brutal-shadow-hover group relative block overflow-hidden rounded-none border-2 border-text bg-surface transition-all duration-200 hover:bg-bg2 ${
                i % 2 === 1 ? "lg:ml-auto lg:max-w-4xl" : "lg:mr-auto lg:max-w-4xl"
              }`}
              data-cursor="pointer"
            >
              <div className="relative flex flex-col gap-6 p-8 lg:p-12">
                <div className="flex flex-wrap items-center gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-none border-2 border-text bg-bg px-3 py-1 text-xs font-bold text-text">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-heading text-2xl font-black text-foreground lg:text-3xl">{project.title}</h3>
                <p className="max-w-lg text-sm font-medium leading-relaxed text-text2">{project.description}</p>

                <div className="flex items-center justify-between border-t-2 border-text pt-6">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-none bg-text" />
                    <span className="text-sm font-bold uppercase tracking-wide text-text">{project.result}</span>
                  </div>
                  <span className="text-sm font-bold text-text transition-colors group-hover:text-accent">
                    View Project ↗
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
