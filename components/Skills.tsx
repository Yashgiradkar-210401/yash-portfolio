export default function Skills() {
  const skillGroups = [
    {
      title: "Analytics & BI",
      skills: [
        "Product Analytics",
        "Business Analytics",
        "Data Analysis",
        "Data Visualization",
        "Dashboarding",
      ],
    },
    {
      title: "Tools & Platforms",
      skills: [
        "Power BI",
        "Tableau",
        "Excel",
        "Streamlit",
        "PostgreSQL",
      ],
    },
    {
      title: "Programming",
      skills: [
        "Python",
        "SQL",
        "Java",
        "Spring Boot",
      ],
    },
    {
      title: "FinTech & Risk",
      skills: [
        "Credit Decisioning",
        "Lending Intelligence",
        "Risk Analytics",
        "Competitive Analysis",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="container-custom py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-4xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-400">
          Skills
        </p>

        <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
          Technical Expertise
        </h2>

        <p className="mt-6 text-gray-400">
          A blend of analytics, technology, and business understanding
          developed through projects, internships, and research.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border border-gray-800 bg-[#111827] p-6"
          >
            <h3 className="text-xl font-semibold">
              {group.title}
            </h3>

            <div className="mt-6 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-gray-800 px-3 py-2 text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}