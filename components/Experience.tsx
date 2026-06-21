const experiences = [
  {
    company: "Recordent Pvt. Ltd.",
    role: "Product Analyst Intern",
    period: "Jun 2026 – Present",
    badge: "Current",
    points: [
      "Researching the Indian MSME lending ecosystem across sourcing, underwriting, credit decisioning, and post-disbursement monitoring.",
      "Conducting competitive analysis of credit bureaus, Account Aggregator ecosystems, and AI-driven lending platforms.",
      "Exploring borrower risk monitoring, dynamic limit management, and creditworthiness assessment frameworks.",
      "Supporting AI-driven credit intelligence and alternative data research initiatives.",
    ],
  },
  {
    company: "Codekul",
    role: "Software Developer Intern",
    period: "3 Months",
    badge: null,
    points: [
      "Worked on backend development using Java, Spring Boot, and PostgreSQL.",
      "Optimized SQL queries and improved database performance.",
      "Supported API testing, debugging, and validation workflows.",
      "Collaborated with development teams on feature documentation and implementation.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400">
          Experience
        </p>

        <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl text-white">
          Professional Journey
        </h2>
      </div>

      <div className="mt-12 space-y-6">
        {experiences.map((exp) => (
          <div
            key={exp.company}
            className="rounded-2xl border border-gray-800 bg-[#111827] p-6 sm:p-8"
          >
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex flex-col gap-1">
                <div className="flex items-center flex-wrap gap-2">
                  <h3 className="text-lg font-semibold text-white sm:text-xl">
                    {exp.role}
                  </h3>
                  {exp.badge && (
                    <span className="rounded-full bg-blue-500/15 border border-blue-500/30 px-2 py-0.5 text-xs font-semibold text-blue-400">
                      {exp.badge}
                    </span>
                  )}
                </div>
                <p className="text-blue-400 font-medium">{exp.company}</p>
              </div>
              <span className="shrink-0 text-sm text-gray-500 sm:text-right">
                {exp.period}
              </span>
            </div>

            {/* Points */}
            <ul className="mt-6 space-y-3">
              {exp.points.map((point, i) => (
                <li key={i} className="flex gap-3 text-sm text-gray-400 sm:text-base">
                  <span className="mt-1 shrink-0 w-1.5 h-1.5 rounded-full bg-blue-400" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}