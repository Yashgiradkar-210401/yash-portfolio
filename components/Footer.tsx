export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#060d1a]">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-center text-xs text-slate-600 sm:text-left">
            © 2026 Yash Giradkar. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {[
              {
                href: "https://www.linkedin.com/in/yash-giradkar-a9725021b/",
                label: "LinkedIn",
              },
              {
                href: "mailto:yash.giradkar@nldalmia.edu.in",
                label: "Email",
              },
              {
                href: "#",
                label: "↑ Top",
              },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="text-xs text-slate-600 transition-colors hover:text-blue-400"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}