
import {
  Code2,
  GraduationCap,
  BrainCircuit,
  Layers3,
} from "lucide-react";

const expertiseAreas = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building practical web applications with modern frontend frameworks, backend technologies, REST APIs, and databases.",
    technologies: ["Next.js", "Python", "Django", "FastAPI"],
  },
  {
    icon: GraduationCap,
    title: "Technology Education",
    description:
      "Creating hands-on programming tutorials and project-based learning experiences for students, developers, and career switchers.",
    technologies: ["Python", "Web Development", "DSA", "Mentoring"],
  },
  {
    icon: BrainCircuit,
    title: "AI & Intelligent Systems",
    description:
      "Exploring machine learning, generative AI, and AI-powered applications that solve practical problems.",
    technologies: ["Machine Learning", "Generative AI", "AI Applications"],
  },
  {
    icon: Layers3,
    title: "Engineering & Architecture",
    description:
      "Designing maintainable application structures, reusable components, backend services, and data-driven solutions.",
    technologies: ["REST APIs", "PostgreSQL", "System Design"],
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-surface px-4 py-20 text-foreground transition-colors duration-200 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#00C6A7]">
            About Me
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Turning Technology into
            <span className="text-[#00C6A7]">
              {" "}Practical Solutions
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg">
            I work at the intersection of software engineering, technology
            education, and artificial intelligence. My focus is on building
            useful applications and helping others learn by building real
            projects.
          </p>
        </div>

        {/* Professional Introduction */}
        <div className="mb-12 grid gap-8 md:grid-cols-2 md:items-start">

          {/* What I Do */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-foreground">
              What I Do
            </h3>

            <p className="mt-4 leading-7 text-muted-foreground">
              I combine hands-on development with practical technical
              education. From backend APIs and full-stack applications to
              programming tutorials and AI experiments, I focus on connecting
              concepts with real-world implementation.
            </p>

            <p className="mt-4 leading-7 text-muted-foreground">
              Through TechWithQamartaj, I aim to make complex technologies
              easier to understand through clear explanations, coding
              demonstrations, and project-based learning.
            </p>
          </div>

          {/* My Approach */}
          <div className="rounded-2xl border border-[#00C6A7]/20 bg-[#00C6A7]/5 p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-foreground">
              My Approach
            </h3>

            <div className="mt-6 space-y-5">
              {[
                {
                  number: "01",
                  title: "Learn",
                  description: "Understand the core concepts.",
                },
                {
                  number: "02",
                  title: "Build",
                  description:
                    "Apply knowledge through practical projects.",
                },
                {
                  number: "03",
                  title: "Improve",
                  description:
                    "Refine solutions with engineering best practices.",
                },
              ].map((item) => (
                <div key={item.number} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00C6A7]/10 text-sm font-bold text-[#00C6A7]">
                    {item.number}
                  </span>

                  <div>
                    <h4 className="font-semibold text-foreground">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Areas of Expertise */}
        <div>
          <div className="mb-7">
            <h3 className="text-2xl font-bold text-foreground">
              Areas of Expertise
            </h3>

            <p className="mt-2 text-muted-foreground">
              The technologies and disciplines I work with.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {expertiseAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  key={area.title}
                  className="group rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-[#00C6A7]/40 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#00C6A7]/10 text-[#00C6A7] transition group-hover:bg-[#00C6A7]/20">
                    <Icon size={24} />
                  </div>

                  <h4 className="text-lg font-semibold text-foreground">
                    {area.title}
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {area.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {area.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-border bg-surface-secondary px-2 py-1 text-xs text-muted-foreground"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
