
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background text-foreground transition-colors duration-200"
    >
      {/* Decorative Accent */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#00C6A7]/10 blur-3xl" />

      <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:px-8">

        {/* Introduction */}
        <div className="order-2 md:order-1">
          <p className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#00C6A7]">
            <span className="h-2 w-2 rounded-full bg-[#00C6A7]" />
            Technology Educator · Developer · AI Explorer
          </p>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Building Software.
            <br />
            Teaching Technology.
            <br />
            <span className="text-[#00C6A7]">Exploring AI.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            I build practical software solutions, teach programming through
            real-world projects, and explore how AI can solve meaningful
            problems.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#00C6A7] px-6 py-3 font-semibold text-slate-950 transition hover:bg-[#00b99c]"
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="https://www.youtube.com/@TechwithQamartaj78"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border px-6 py-3 font-semibold text-foreground transition hover:border-[#00C6A7]/60 hover:text-[#00C6A7]"
            >
              <span aria-hidden="true" className="text-lg">▶</span>
              Visit My YouTube
            </a>
          </div>

          {/* Discover More */}
          <a
            href="#about"
            className="mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-[#00C6A7]"
          >
            Discover more
            <ArrowDown size={16} />
          </a>
        </div>

        {/* Portrait */}
        <div className="order-1 flex justify-center md:order-2 md:justify-end">
          <div className="relative w-full max-w-sm">
            <div className="absolute -inset-3 rotate-3 rounded-4xl border border-[#00C6A7]/30" />

            <div className="relative aspect-4/5 overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-2xl shadow-[#00C6A7]/10">
              <Image
                src="/images/Khamartaj Kalegar-professional.png"
                alt="Qamartaj — technology educator and software developer"
                fill
                priority
                sizes="(max-width: 768px) 85vw, 384px"
                className="object-cover"
              />
            </div>

            {/* Floating Info Card */}
            <div className="absolute -bottom-5 -left-5 rounded-2xl border border-border bg-card px-5 py-4 shadow-xl">
              <p className="text-sm font-semibold text-foreground">
                Learn · Build · Innovate
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                Code with purpose.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
