export default function Resume() {
  return (
    <section
      id="resume"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 md:py-24"
    >
      <div className="relative overflow-hidden rounded-3xl border border-blue-500/15 bg-gradient-to-br from-blue-600/8 to-violet-600/8 p-10 text-center md:p-16">
        {/* Background glow */}
        <div className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl" />

        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400">
          Resume
        </p>

        <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl md:text-5xl">
          Download My Resume
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm text-slate-400 sm:text-base">
          Explore my experience in Product Analytics, Business Intelligence,
          Credit Decisioning, Lending Intelligence, Risk Analytics, and
          data-driven decision systems.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="/resume/Yash_Giradkar_Resume.pdf"
            download
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3.5 text-sm font-semibold text-white transition hover:opacity-90 active:scale-95 sm:w-auto"
          >
            ⬇ Download PDF
          </a>

          <a
            href="/resume/Yash_Giradkar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-8 py-3.5 text-sm font-semibold text-slate-300 transition hover:bg-white/5 active:scale-95 sm:w-auto"
          >
            ↗ View Online
          </a>
        </div>
      </div>
    </section>
  );
}