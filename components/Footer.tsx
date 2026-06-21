export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-[#0b1120] py-8">
      <div className="container-custom">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">
          <p className="text-sm text-gray-400">
            © 2026 Yash Giradkar. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="https://www.linkedin.com/in/yash-giradkar-a9725021b/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 transition hover:text-blue-400"
            >
              LinkedIn
            </a>

            <a
              href="mailto:yash.giradkar@nldalmia.edu.in"
              className="text-sm text-gray-400 transition hover:text-blue-400"
            >
              Email
            </a>

            <a
              href="#"
              className="text-sm text-gray-400 transition hover:text-blue-400"
            >
              Back to Top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}