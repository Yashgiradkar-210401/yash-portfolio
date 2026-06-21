export default function Resume() {
  return (
    <section
      id="resume"
      className="container-custom py-16 sm:py-20 md:py-24"
    >
      <div className="rounded-3xl border border-gray-800 bg-[#111827] p-8 text-center md:p-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-400">
          Resume
        </p>

        <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
          Download My Resume
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-gray-400">
          Explore my experience in Product Analytics, Business Intelligence,
          Credit Decisioning, Lending Intelligence, Risk Analytics, and
          data-driven decision systems.
        </p>

        <div className="mt-8">
          <a
            href="/resume/Yash_Giradkar_Resume.pdf"
            download
            className="inline-flex rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}