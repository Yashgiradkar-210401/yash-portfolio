export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 md:py-24"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/7 bg-gradient-to-br from-blue-600/8 to-violet-600/8 p-8 md:p-14">
        {/* Glow */}
        <div className="pointer-events-none absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-violet-600/10 blur-3xl" />

        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400">
          Contact
        </p>

        <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl md:text-5xl">
          Let's Connect
        </h2>

        <p className="mt-5 max-w-xl text-sm text-slate-400 sm:text-base">
          Interested in Product Analytics, Business Intelligence, FinTech,
          Risk Analytics, or collaboration opportunities? Feel free to reach out.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              label: "Email",
              value: "yash.giradkar@nldalmia.edu.in",
              href: "mailto:yash.giradkar@nldalmia.edu.in",
              colored: true,
            },
            {
              label: "Location",
              value: "Mumbai, India",
              href: null,
              colored: false,
            },
            {
              label: "LinkedIn",
              value: "View Profile →",
              href: "https://www.linkedin.com/in/yash-giradkar-a9725021b/",
              colored: true,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/7 bg-white/3 p-5"
            >
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                {item.label}
              </p>

              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className={`break-all text-sm transition ${
                    item.colored
                      ? "text-blue-400 hover:text-blue-300"
                      : "text-slate-300"
                  }`}
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-sm text-slate-300">
                  {item.value}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}