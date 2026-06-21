export default function Hero() {
  return (
    <section className="container-custom flex min-h-screen items-center py-16">
      <div className="max-w-4xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
          Product Analyst Intern @ Recordent
        </p>

        <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Yash Giradkar
        </h1>

        <h2 className="mt-4 text-lg font-medium text-muted sm:text-xl md:text-2xl">
          Product Analytics • Business Intelligence • FinTech
        </h2>

        <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          PGDM (Business Analytics) student at NL Dalmia focused on Product
          Analytics, Credit Decisioning, Lending Intelligence, Risk Analytics,
          Business Intelligence, and AI-driven decision systems.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <button className="w-full rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 sm:w-auto">
            View Projects
          </button>

          <button className="w-full rounded-xl border border-gray-600 px-6 py-3 font-medium transition hover:bg-gray-800 sm:w-auto">
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}