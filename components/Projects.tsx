export default function Projects() {
  const projects = [
    {
      title: "NexusIQ",
      subtitle: "Enterprise Decision Intelligence Platform",
      description:
        "Built an enterprise analytics platform with executive dashboards, forecasting models, KPI monitoring, and business risk analysis.",
      tech: [
        "Python",
        "PostgreSQL",
        "Streamlit",
        "Plotly",
        "Scikit-Learn",
      ],
    },
    {
      title: "Rail Crowd Forecasting System",
      subtitle: "Passenger Demand & Revenue Intelligence",
      description:
        "Developed a machine learning system to forecast coach-level passenger crowding, demand patterns, and revenue leakage.",
      tech: [
        "Python",
        "Machine Learning",
        "Pandas",
        "Streamlit",
      ],
    },
    {
      title: "CAIS",
      subtitle: "Competitive Analysis Intelligence System",
      description:
        "Created a competitive benchmarking framework used for institute comparison, reporting, and strategic decision-making.",
      tech: [
        "Analytics",
        "Research",
        "Dashboarding",
        "Reporting",
      ],
    },
  ];

  return (
    <section
      id="projects"
      className="container-custom py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-4xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-400">
          Projects
        </p>

        <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
          Featured Work
        </h2>

        <p className="mt-6 text-gray-400">
          Projects focused on analytics, forecasting, business intelligence,
          and decision-support systems.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.title}
            className="rounded-2xl border border-gray-800 bg-[#111827] p-6 transition hover:border-blue-500"
          >
            <h3 className="text-2xl font-semibold">
              {project.title}
            </h3>

            <p className="mt-2 text-blue-400">
              {project.subtitle}
            </p>

            <p className="mt-4 text-gray-400">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-gray-800 px-3 py-1 text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            <button className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
              View Project
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}