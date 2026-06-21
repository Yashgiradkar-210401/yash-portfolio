export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400">
          About Me
        </p>

        <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl text-white">
          Building Data-Driven{" "}
          <span className="text-blue-400">Decision Systems</span>
        </h2>

        <div className="mt-8 space-y-4">
          <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
            I am a PGDM (Business Analytics) student at NL Dalmia Institute of
            Management and currently working as a <strong className="text-gray-300">Product Analyst Intern</strong> at Recordent.
          </p>
          <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
            My work focuses on Product Analytics, Business Intelligence,
            Credit Decisioning, Lending Intelligence, and Risk Analytics within
            the FinTech ecosystem.
          </p>
          <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
            I enjoy transforming complex data into actionable business insights
            through analytics, forecasting, dashboarding, and intelligent
            decision-support systems.
          </p>
          <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
            My technical toolkit includes <strong className="text-gray-300">SQL, Python, Excel, Power BI,
            Tableau</strong>, and Business Analytics.
          </p>
        </div>
      </div>
    </section>
  );
}