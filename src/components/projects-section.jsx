
import { ArrowUpRight, Code2, Layers3, BrainCircuit } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "LearnOps AI : Intelligent Learning Management SaaS",
    category: "EdTech · AI based Development",
    description:
      "A learning platform focused on student dashboards, course management, authentication, and structured learning experiences.",
    technologies: ["Next.js", "Tailwind CSS", "Prisma", "PostgreSQL"],
    status: "In Development",
    statusColor: "text-amber-500 bg-amber-500/10",
    icon: Layers3,
    github: "",
    demo: "",
  },
  {
    number: "02",
    title: "InsightOps AI : Business Data Analytics Assistant",
    category: "Business Software · Architecture",
    description:
      "A course portal PoC exploring course cards, enrollment interactions, reusable UI components, and backend API integration.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    status: "Learning PoC",
    statusColor: "text-sky-500 bg-sky-500/10",
    icon: Code2,
    github: "",
    demo: "",
  },
  {
    number: "03",
    title: "DevFlow AI : Developer Productivity & API Testing Platform",
    category: "Developer Productivity · Full-Stack Development",
    description:
      "A planned solution connecting a property marketing website with a CRM for project information, inventory, and lead management.",
    technologies: ["Next.js", "Express", "PostgreSQL", "AdminJS"],
    status: "Planned",
    statusColor: "text-muted-foreground bg-surface-secondary",
    icon: BrainCircuit,
    github: "",
    demo: "",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="bg-background px-4 py-20 text-foreground transition-colors duration-200 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#00C6A7]">
              Selected Work
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Projects That Turn
              <span className="text-[#00C6A7]"> Ideas into Code</span>
            </h2>

            <p className="mt-5 leading-7 text-muted-foreground">
              A look at the applications, learning projects, and software
              concepts I work on to solve practical problems.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Code2 size={18} className="text-[#00C6A7]" />
            Practical engineering
          </div>
        </div>

        {/* Project cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.number}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-[#00C6A7]/40 hover:shadow-lg sm:p-7"
              >
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00C6A7]/20 bg-[#00C6A7]/10 text-[#00C6A7]">
                    <Icon size={24} />
                  </div>

                  <span className="text-sm font-medium tracking-wider text-muted-foreground">
                    {project.number}
                  </span>
                </div>

                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {project.category}
                </p>

                <h3 className="mt-3 text-xl font-semibold transition group-hover:text-[#00C6A7]">
                  {project.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-border bg-surface-secondary px-2.5 py-1.5 text-xs text-muted-foreground"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${project.statusColor}`}
                  >
                    {project.status}
                  </span>

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00C6A7] hover:text-foreground"
                    >
                      View Project
                      <ArrowUpRight size={16} />
                    </a>
                  ) : project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00C6A7] hover:text-foreground"
                    >
                      View Code
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      Details coming soon
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing message */}
        <div className="mt-10 rounded-2xl border border-border bg-surface px-6 py-7 text-center sm:px-10">
          <p className="text-foreground">
            Good software starts with a problem, grows through experimentation,
            and improves with every iteration.
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            More projects and demonstrations will be added as they are ready to showcase.
          </p>
        </div>
      </div>
    </section>
  );
}
