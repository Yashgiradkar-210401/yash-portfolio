export default function CurrentFocus() {
  const focusAreas = [
    {
      title: "Credit Decisioning",
      description:
        "Researching modern credit assessment frameworks, underwriting processes, and borrower evaluation systems.",
    },
    {
      title: "Lending Intelligence",
      description:
        "Analyzing MSME lending ecosystems, alternative data sources, and lender decision-making workflows.",
    },
    {
      title: "Risk Analytics",
      description:
        "Exploring borrower monitoring, early warning indicators, and data-driven risk assessment models.",
    },
    {
      title: "AI Strategy",
      description:
        "Studying how AI can enhance credit intelligence, business decisions, and financial operations.",
    },
  ];

  return (
    <section
      id="focus"
      className="container-custom py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-4xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-400">
          Current Focus
        </p>

        <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
          Areas I Am Exploring
        </h2>

        <p className="mt-6 text-base text-gray-400 sm:text-lg">
          Through my Product Analyst internship and business analytics journey,
          I am actively working across fintech, lending, and decision
          intelligence domains.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {focusAreas.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-gray-800 bg-[#111827] p-6"
          >
            <h3 className="text-xl font-semibold">{item.title}</h3>

            <p className="mt-4 text-gray-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}