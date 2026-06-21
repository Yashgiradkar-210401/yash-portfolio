export default function Contact() {
  return (
    <section
      id="contact"
      className="container-custom py-16 sm:py-20 md:py-24"
    >
      <div className="rounded-3xl border border-gray-800 bg-[#111827] p-8 md:p-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-400">
          Contact
        </p>

        <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
          Let's Connect
        </h2>

        <p className="mt-6 max-w-2xl text-gray-400">
          Interested in Product Analytics, Business Intelligence,
          FinTech, Risk Analytics, or collaboration opportunities?
          Feel free to reach out.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-gray-800 p-5">
            <h3 className="font-semibold">Email</h3>
            <p className="mt-2 text-gray-400">
              yash.giradkar@nldalmia.edu.in
            </p>
          </div>

          <div className="rounded-xl border border-gray-800 p-5">
            <h3 className="font-semibold">Location</h3>
            <p className="mt-2 text-gray-400">
              Mumbai, India
            </p>
          </div>

          <div className="rounded-xl border border-gray-800 p-5">
            <h3 className="font-semibold">LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/yash-giradkar-a9725021b/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-blue-400"
            >
              View Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}