
import {
  ArrowUpRight,
  Play,
  Code2,
  BrainCircuit,
  GraduationCap,
  Rocket,
} from "lucide-react";

const contentCategories = [
  {
    icon: Code2,
    title: "Programming & Full-Stack",
    description:
      "Python, web development, backend APIs, databases, and practical coding demonstrations.",
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "AI and machine learning fundamentals, generative AI, and AI-powered application development.",
  },
  {
    icon: GraduationCap,
    title: "Developer Learning",
    description:
      "Concept explanations, interview preparation, data structures, algorithms, and career-focused learning.",
  },
  {
    icon: Rocket,
    title: "Build Real Projects",
    description:
      "Step-by-step implementation that connects technical concepts with working applications.",
  },
];

export default function YouTubeSection() {
  return (
    <section
      id="youtube"
      className="relative overflow-hidden bg-surface px-4 py-20 text-foreground transition-colors duration-200 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-[#00C6A7]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Channel introduction */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#00C6A7]">
              Learn With Me
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Technology Made Practical.
              <span className="text-[#00C6A7]"> Learning Made Real.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              TechWithQamartaj is where programming concepts meet practical
              implementation. Explore tutorials, development workflows, and
              AI concepts through clear explanations and hands-on examples.
            </p>

            <a
              href="https://www.youtube.com/@TechwithQamartaj78/"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#00C6A7] px-6 py-3 font-semibold text-slate-950 transition hover:bg-[#00b99c]"
            >
              <Play size={18} fill="currentColor" />
              Explore YouTube Channel
              <ArrowUpRight size={18} />
            </a>

            <p className="mt-4 text-sm text-muted-foreground">
              Tutorials · Practical coding · Real-world projects
            </p>
          </div>

          {/* Channel feature panel */}
          <div className="relative">
            <div className="absolute -inset-3 rotate-2 rounded-3xl border border-[#00C6A7]/20" />

            <div className="relative rounded-3xl border border-border bg-card p-7 shadow-sm sm:p-9">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#00C6A7]/10 text-[#00C6A7]">
                  <Code2 size={28} />
                </div>

                <div>
                  <p className="text-xl font-bold">
                    TechWith<span className="text-[#00C6A7]">Qamartaj</span>
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Build skills by building projects
                  </p>
                </div>
              </div>

              <div className="my-7 h-px bg-border" />

              <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
                The learning approach
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  "Understand concepts",
                  "Write practical code",
                  "Build applications",
                  "Explore AI solutions",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex min-h-20 items-center gap-3 rounded-xl border border-border bg-surface-secondary p-3"
                  >
                    <span className="text-sm font-bold text-[#00C6A7]">
                      0{index + 1}
                    </span>
                    <span className="text-sm leading-5 text-foreground">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-[#00C6A7]/5 p-4">
                <p className="text-sm leading-6 text-foreground">
                  Learn <span className="text-[#00C6A7]">→</span> Practice{" "}
                  <span className="text-[#00C6A7]">→</span> Build{" "}
                  <span className="text-[#00C6A7]">→</span> Innovate
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content categories */}
        <div className="mt-20">
          <div className="mb-8">
            <h3 className="text-2xl font-bold sm:text-3xl">
              What You'll Learn
            </h3>
            <p className="mt-3 text-muted-foreground">
              Explore content across software development, AI, and technical learning.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contentCategories.map((category) => {
              const Icon = category.icon;

              return (
                <article
                  key={category.title}
                  className="rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-[#00C6A7]/40 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#00C6A7]/10 text-[#00C6A7]">
                    <Icon size={23} />
                  </div>

                  <h4 className="text-lg font-semibold">{category.title}</h4>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {category.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
