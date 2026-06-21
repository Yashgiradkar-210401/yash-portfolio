const timeline = [
  {
    year: "2026",
    title: "Product Analyst Intern",
    company: "Recordent Pvt. Ltd.",
    description:
      "Working on Credit Decisioning, Lending Intelligence, Risk Analytics, and AI-driven credit research.",
    current: true,
  },
  {
    year: "2025",
    title: "PGDM Business Analytics",
    company: "NL Dalmia Institute of Management",
    description:
      "Started specialization in Business Analytics with focus on Product Analytics and Business Intelligence.",
    current: false,
  },
  {
    year: "2025",
    title: "Placement Representative & Sector Head – IT",
    company: "NL Dalmia",
    description:
      "Managing recruiter coordination, student tracking, and placement activities.",
    current: false,
  },
  {
    year: "2023",
    title: "Software Developer Intern",
    company: "Codekul",
    description:
      "Worked on Java, Spring Boot, APIs, PostgreSQL, and backend development.",
    current: false,
  },
  {
    year: "2023",
    title: "Bachelor of Engineering (IT)",
    company: "KDK College of Engineering",
    description: "Completed BE in Information Technology.",
    current: false,
  },
];

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400">
          Timeline
        </p>

        <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl text-white">
          My Journey
        </h2>
      </div>

      {/* Timeline List */}
      <div className="mt-12 relative">
        {/* Vertical line — hidden on xs, shown on sm+ */}
        <div className="hidden sm:block absolute left-[90px] top-0 bottom-0 w-px bg-gray-800" />

        <div className="space-y-6">
          {timeline.map((item, i) => (
            <div key={i} className="flex flex-col sm:flex-row gap-4 sm:gap-0">
              {/* Year column */}
              <div className="sm:w-[90px] sm:pr-4 flex sm:flex-col sm:items-end shrink-0">
                <span
                  className={`text-sm font-bold ${
                    item.current ? "text-blue-400" : "text-gray-500"
                  }`}
                >
                  {item.year}
                </span>
              </div>

              {/* Dot (hidden on mobile) */}
              <div className="hidden sm:flex items-start justify-center w-8 shrink-0 pt-0.5">
                <div
                  className={`w-3 h-3 rounded-full border-2 ${
                    item.current
                      ? "bg-blue-500 border-blue-400"
                      : "bg-gray-800 border-gray-600"
                  }`}
                />
              </div>

              {/* Card */}
              <div
                className={`flex-1 sm:ml-4 rounded-2xl border p-5 sm:p-6 transition-colors ${
                  item.current
                    ? "border-blue-500/40 bg-[#0f1d2e]"
                    : "border-gray-800 bg-[#111827]"
                }`}
              >
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-blue-400">
                      {item.company}
                    </p>
                  </div>
                  {item.current && (
                    <span className="text-xs rounded-full bg-blue-500/15 border border-blue-500/30 px-2 py-0.5 text-blue-400 font-semibold shrink-0">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}