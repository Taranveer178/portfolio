import * as Icons from 'lucide-react';

export default function Header(props) {
  const { scrollToSection, IMAGES, setPreviewModal, setMobileMenuOpen, mobileMenuOpen } = props;
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
        <nav className="mx-auto flex max-w-[1200px] items-center justify-between rounded-full border border-white/90 bg-white/85 px-4 py-2.5 shadow-lg shadow-blue-900/5 backdrop-blur-2xl sm:px-6">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('top');
            }}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <img
              src={IMAGES.photo}
              alt="Taranveer Singh"
              className="h-10 w-10 rounded-2xl object-cover shadow-md shadow-blue-600/20 transition-transform group-hover:scale-105"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif block text-base font-bold leading-none tracking-tight text-slate-900">
                  Taranveer Singh
                </span>
                <span className="inline-block h-2 w-2 rounded-full bg-blue-500 animate-pulse" title="Full-Time Developer" />
              </div>
              <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-widest text-blue-600">
                Online CV • Web Developer
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {[
              { label: 'Introduction', id: 'top' },
              { label: 'ShareBills App', id: 'mobile-showcase' },
              { label: 'Projects Done', id: 'projects' },
              { label: 'Technical Stack', id: 'skills' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
              >
                {item.label}
              </button>
            ))}
            <a href="/blog" className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700">
              Blog
            </a>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => setPreviewModal('resume')}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50/80 px-3.5 text-xs font-bold text-blue-700 transition-all hover:-translate-y-0.5 hover:bg-blue-100 active:scale-95"
            >
              <Icons.Download size={13} />
              <span>Download CV</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-gradient-to-b from-blue-600 to-blue-700 px-4 text-xs font-bold text-white shadow-md shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:from-blue-500 hover:to-blue-700 hover:shadow-lg active:scale-95"
            >
              <span>Connect</span>
              <Icons.ArrowRight size={13} />
            </button>
          </div>

          <div className="flex items-center gap-2 sm:hidden">
            <button
              type="button"
              onClick={() => setPreviewModal('resume')}
              className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700"
            >
              CV
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/90 bg-white/90 text-slate-700 shadow-sm"
            >
              {mobileMenuOpen ? <Icons.X size={18} /> : <Icons.Menu size={18} />}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="mx-auto mt-2 max-w-[1200px] rounded-3xl border border-white/90 bg-white/95 p-4 shadow-2xl backdrop-blur-2xl lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Introduction', id: 'top' },
                { label: 'ShareBills App', id: 'mobile-showcase' },
                { label: 'Projects', id: 'projects' },
                { label: 'Technical Stack', id: 'skills' },
                { label: 'Connect', id: 'contact' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="rounded-2xl bg-slate-100/80 px-3.5 py-2.5 text-left text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                >
                  {item.label}
                </button>
              ))}
              <a href="/blog" onClick={() => setMobileMenuOpen(false)} className="rounded-2xl bg-slate-100/80 px-3.5 py-2.5 text-left text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700">
                Blog
              </a>
            </div>
            <div className="mt-3 flex flex-col gap-2 border-t border-slate-200/70 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setPreviewModal('resume');
                }}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-blue-50 text-xs font-bold text-blue-700"
              >
                <Icons.Download size={14} />
                <span>View &amp; Download CV</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-blue-600 to-blue-700 text-xs font-bold text-white shadow-md shadow-blue-600/20"
              >
                <Icons.Mail size={14} />
                <span>Get in Touch</span>
              </button>
            </div>
          </div>
        )}
      </header>
  );
}
