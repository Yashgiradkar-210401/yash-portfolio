import Image from "next/image";

export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-18 sm:pb-20">
      <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:gap-16">

        {/* Image */}
        <div className="flex-shrink-0 flex justify-center">
          <div className="relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-xl" />
            <Image
              src="/images/profile.jpg"
              alt="Yash Giradkar"
              width={240}
              height={240}
              priority
              className="relative rounded-3xl border border-blue-400/20 object-cover shadow-2xl w-44 h-44 sm:w-52 sm:h-52 lg:w-[240px] lg:h-[240px]"
            />
          </div>
        </div>

        {/* Content */}
        <div className="w-full text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/25 rounded-full px-3 py-1 mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400" />
            </span>

            <span className="text-xs font-semibold text-blue-400 tracking-wide">
              Product Analyst Intern @ Recordent
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl gradient-text">
            Yash Giradkar
          </h1>

          <p className="mt-3 text-base font-medium text-slate-400 sm:text-lg">
            Product Analytics · Credit Intelligence · FinTech
          </p>

          <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-sm leading-relaxed text-slate-400 sm:text-base">
            Transforming complex data into actionable insights through analytics,
            credit decisioning, risk assessment, and AI-driven decision systems.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
            <a
              href="#projects"
              className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-center text-sm font-semibold text-white transition hover:opacity-90 active:scale-95"
            >
              View Projects
            </a>

            <a
              href="/resume/Yash_Giradkar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto rounded-xl border border-blue-500/30 px-6 py-3 text-center text-sm font-semibold text-blue-400 transition hover:bg-blue-500/10 active:scale-95"
            >
              Download Resume
            </a>

            <a
              href="https://www.linkedin.com/in/yash-giradkar-a9725021b/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto rounded-xl border border-white/10 px-6 py-3 text-center text-sm font-semibold text-slate-300 transition hover:bg-white/5 active:scale-95"
            >
              LinkedIn →
            </a>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-3 gap-3">
            {[
              { num: "2+", label: "Internships" },
              { num: "3+", label: "Projects" },
              { num: "FinTech", label: "Domain" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/7 bg-white/3 p-4 text-center"
              >
                <p className="text-xl font-bold gradient-text-blue sm:text-2xl">
                  {s.num}
                </p>

                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}