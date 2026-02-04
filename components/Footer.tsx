export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-slate-600 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:justify-between">
          <div className="space-y-2">
            <p className="text-base font-semibold text-slate-900">
              CyberSecure
            </p>
            <p className="max-w-xs text-xs text-slate-500 sm:text-sm">
              A modern cybersecurity platform focused on human risk, training,
              and continuous risk assessment.
            </p>
          </div>
          <div className="grid flex-1 gap-6 text-xs sm:grid-cols-3 sm:text-sm">
            <div>
              <p className="font-semibold text-slate-900">Company</p>
              <ul className="mt-2 space-y-1">
                <li>
                  <a
                    href="#about"
                    className="text-slate-600 transition hover:text-burgundy"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    className="text-slate-600 transition hover:text-burgundy"
                  >
                    Platform
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Links</p>
              <ul className="mt-2 space-y-1">
                <li>
                  <a
                    href="#courses"
                    className="text-slate-600 transition hover:text-burgundy"
                  >
                    Courses
                  </a>
                </li>
                <li>
                  <a
                    href="#home"
                    className="text-slate-600 transition hover:text-burgundy"
                  >
                    Use Cases
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Contact</p>
              <ul className="mt-2 space-y-1">
                <li>
                  <a
                    href="mailto:hello@cybersecure.example"
                    className="text-slate-600 transition hover:text-burgundy"
                  >
                    hello@cybersecure.example
                  </a>
                </li>
                <li className="text-slate-500">+1 (555) 123-4567</li>
              </ul>
            </div>
          </div>
        </div>
        <p className="mt-6 text-xs text-slate-400">
          © 2026 CyberSecure. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

