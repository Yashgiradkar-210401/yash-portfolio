const skillGroups = [
  {
    title: "Analytics & BI",
    icon: "📈",
    skills: ["Product Analytics", "Business Analytics", "Data Analysis", "Data Visualization", "Dashboarding"],
  },
  {
    title: "Tools & Platforms",
    icon: "🛠️",
    skills: ["Power BI", "Tableau", "Excel", "Streamlit", "PostgreSQL"],
  },
  {
    title: "Programming",
    icon: "💻",
    skills: ["Python", "SQL", "Java", "Spring Boot"],
  },
  {
    title: "FinTech & Risk",
    icon: "🏦",
    skills: ["Credit Decisioning", "Lending Intelligence", "Risk Analytics", "Competitive Analysis"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400">
          Skills
        </p>

        <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl text-white">
          Technical Expertise
        </h2>

        <p className="mt-5 text-base text-gray-400 sm:text-lg">
          A blend of analytics, technology, and business understanding
          developed through projects, internships, and research.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border border-gray-800 bg-[#111827] p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="text-xl">{group.icon}</span>
              <h3 className="text-lg font-semibold text-white">{group.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-gray-800 border border-gray-700 px-3 py-1.5 text-sm text-gray-300"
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