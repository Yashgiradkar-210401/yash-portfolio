export default function Experience() {
  const experiences = [
    {
      company: "Recordent Pvt. Ltd.",
      role: "Product Analyst Intern",
      period: "Jun 2026 – Present",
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
      points: [
        "Worked on backend development using Java, Spring Boot, and PostgreSQL.",
        "Optimized SQL queries and improved database performance.",
        "Supported API testing, debugging, and validation workflows.",
        "Collaborated with development teams on feature documentation and implementation.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="container-custom py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-4xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-400">
          Experience
        </p>

        <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
          Professional Journey
        </h2>
      </div>

      <div className="mt-12 space-y-8">
        {experiences.map((exp) => (
          <div
            key={exp.company}
            className="rounded-2xl border border-gray-800 bg-[#111827] p-6"
          >
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-semibold">
                  {exp.role}
                </h3>

                <p className="text-blue-400">
                  {exp.company}
                </p>
              </div>

              <p className="text-sm text-gray-400">
                {exp.period}
              </p>
            </div>

            <ul className="mt-6 space-y-3 text-gray-400">
              {exp.points.map((point) => (
                <li key={point}>• {point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}