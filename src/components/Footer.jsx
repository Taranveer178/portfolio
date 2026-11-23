import * as Icons from 'lucide-react';

export default function Footer(props) {
  const { IMAGES, scrollToSection } = props;
  return (
    <footer className="relative z-10 border-t border-blue-900 bg-[#0A1322] text-white">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12">
          <div className="flex flex-col gap-6 border-b border-white/10 pb-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <img
                src={IMAGES.photo}
                alt="Taranveer Singh"
                className="h-10 w-10 rounded-xl object-cover shadow-xs ring-1 ring-white/20"
              />
              <div>
                <p className="font-serif text-sm font-bold tracking-tight text-white">Taranveer Singh</p>
                <p className="mt-0.5 text-xs text-white/60">
                  Full-Stack Web Developer • PHP, Laravel, React &amp; MySQL • Binary Data Pvt Ltd.
                </p>
              </div>
            </div>
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/70"
            >
              <button
                type="button"
                onClick={() => scrollToSection('top')}
                className="transition-colors hover:text-white"
              >
                Intro
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('mobile-showcase')}
                className="transition-colors hover:text-white"
              >
                ShareBills
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="transition-colors hover:text-white"
              >
                Projects Done
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('resume')}
                className="transition-colors hover:text-white"
              >
                Resume CV
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('skills')}
                className="transition-colors hover:text-white"
              >
                Skills
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="transition-colors hover:text-white"
              >
                Connect
              </button>
              <a href="/blog" className="transition-colors hover:text-white">Blog</a>
            </nav>
          </div>
          <div className="flex flex-col gap-2 pt-5 text-[11px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Taranveer Singh. All rights reserved.</p>
            <p>Digital CV • Mohali, Punjab, India.</p>
          </div>
        </div>
      </footer>
  );
}
