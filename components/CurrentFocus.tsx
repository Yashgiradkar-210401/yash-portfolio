const focusAreas = [
  {
    icon: "🏦",
    title: "Credit Decisioning",
    description:
      "Researching modern credit assessment frameworks, underwriting processes, and borrower evaluation systems.",
  },
  {
    icon: "📊",
    title: "Lending Intelligence",
    description:
      "Analyzing MSME lending ecosystems, alternative data sources, and lender decision-making workflows.",
  },
  {
    icon: "⚠️",
    title: "Risk Analytics",
    description:
      "Exploring borrower monitoring, early warning indicators, and data-driven risk assessment models.",
  },
  {
    icon: "🤖",
    title: "AI Strategy",
    description:
      "Studying how AI can enhance credit intelligence, business decisions, and financial operations.",
  },
];

export default function CurrentFocus() {
  return (
    <section
      id="focus"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400">
          Current Focus
        </p>

        <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl text-white">
          Areas I Am Exploring
        </h2>

        <p className="mt-5 text-base text-gray-400 sm:text-lg">
          Through my Product Analyst internship and business analytics journey,
          I am actively working across fintech, lending, and decision
          intelligence domains.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
        {focusAreas.map((item) => (
          <div
            key={item.title}
            className="group rounded-2xl border border-gray-800 bg-[#111827] p-6 transition-all duration-200 hover:border-blue-500/50 hover:bg-[#141f35]"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">{item.icon}</span>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 sm:text-base">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}