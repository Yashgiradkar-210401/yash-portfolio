export default function Timeline() {
  const timeline = [
    {
      year: "2026",
      title: "Product Analyst Intern",
      company: "Recordent Pvt. Ltd.",
      description:
        "Working on Credit Decisioning, Lending Intelligence, Risk Analytics, and AI-driven credit research.",
    },
    {
      year: "2025",
      title: "PGDM Business Analytics",
      company: "NL Dalmia Institute of Management",
      description:
        "Started specialization in Business Analytics with focus on Product Analytics and Business Intelligence.",
    },
    {
      year: "2025",
      title: "Placement Representative & Sector Head - IT",
      company: "NL Dalmia",
      description:
        "Managing recruiter coordination, student tracking, and placement activities.",
    },
    {
      year: "2023",
      title: "Software Developer Intern",
      company: "Codekul",
      description:
        "Worked on Java, Spring Boot, APIs, PostgreSQL, and backend development.",
    },
    {
      year: "2023",
      title: "Bachelor of Engineering (IT)",
      company: "KDK College of Engineering",
      description:
        "Completed BE in Information Technology.",
    },
  ];

  return (
    <section
      id="timeline"
      className="container-custom py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-4xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-400">
          Timeline
        </p>

        <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
          My Journey
        </h2>
      </div>

      <div className="mt-12 space-y-6">
        {timeline.map((item) => (
          <div
            key={`${item.year}-${item.title}`}
            className="rounded-2xl border border-gray-800 bg-[#111827] p-6"
          >
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

              <span className="text-blue-400 font-medium">
                {item.year}
              </span>
            </div>

            <p className="mt-2 text-gray-300">
              {item.company}
            </p>

            <p className="mt-4 text-gray-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}