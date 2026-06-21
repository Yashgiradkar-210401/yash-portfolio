const projects = [
  {
    title: "NexusIQ",
    subtitle: "Enterprise Decision Intelligence Platform",
    description:
      "Built an enterprise analytics platform with executive dashboards, forecasting models, KPI monitoring, and business risk analysis.",
    tech: ["Python", "PostgreSQL", "Streamlit", "Plotly", "Scikit-Learn"],
  },
  {
    title: "Rail Crowd Forecasting",
    subtitle: "Passenger Demand & Revenue Intelligence",
    description:
      "Developed a machine learning system to forecast coach-level passenger crowding, demand patterns, and revenue leakage.",
    tech: ["Python", "Machine Learning", "Pandas", "Streamlit"],
  },
  {
    title: "CAIS",
    subtitle: "Competitive Analysis Intelligence System",
    description:
      "Created a competitive benchmarking framework used for institute comparison, reporting, and strategic decision-making.",
    tech: ["Analytics", "Research", "Dashboarding", "Reporting"],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400">
          Projects
        </p>

        <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl text-white">
          Featured Work
        </h2>

        <p className="mt-5 text-base text-gray-400 sm:text-lg">
          Projects focused on analytics, forecasting, business intelligence,
          and decision-support systems.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group flex flex-col rounded-2xl border border-gray-800 bg-[#111827] p-6 transition-all duration-200 hover:border-blue-500/60 hover:shadow-lg hover:shadow-blue-500/5"
          >
            <h3 className="text-xl font-bold text-white">{project.title}</h3>
            <p className="mt-1 text-sm font-medium text-blue-400">{project.subtitle}</p>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-400">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-gray-800 px-3 py-1 text-xs font-medium text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <button className="mt-6 w-full rounded-xl bg-blue-600/20 border border-blue-600/30 px-4 py-2.5 text-sm font-semibold text-blue-400 transition hover:bg-blue-600 hover:text-white hover:border-blue-600 active:scale-95">
              View Project
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}