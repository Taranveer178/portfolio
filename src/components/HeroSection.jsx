import * as Icons from 'lucide-react';

export default function HeroSection(props) {
  const { RevealOnScroll, scrollToSection, setPreviewModal, handleCopyEmail, copiedEmail, IMAGES } = props;
  return (
    <section id="top" className="relative z-10 mx-auto max-w-[1200px] px-4 pb-16 pt-8 sm:px-6 md:pb-20 md:pt-10">
        <div aria-hidden="true" className="landing-dot-field pointer-events-none absolute inset-0 -z-10 opacity-70" />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <RevealOnScroll delay={50}>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/90 bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur-md">
                <span className="flex h-2 w-2 rounded-full bg-blue-600" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                  Full-Time Jr. Web Developer @ Binary Data Pvt Ltd
                </span>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={150}>
              <h1 className="font-serif mt-4 text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
                Hello, I'm Taranveer Singh.{' '}
                <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 bg-clip-text text-transparent italic block sm:inline">
                  Full-Stack Web Developer.
                </span>
              </h1>
            </RevealOnScroll>

            <RevealOnScroll delay={250}>
              <p className="mx-auto mt-3.5 max-w-xl text-sm font-normal leading-relaxed text-slate-600 sm:text-base lg:mx-0">
                I am a full-time software developer based in Mohali, Punjab, holding a B.Tech in Computer Science &amp; Engineering from Chandigarh Group of Colleges. I enjoy engineering reliable web applications with Core PHP, Laravel, React, and MySQL, alongside generative AI tools. Welcome to my digital CV.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={320}>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                {[
                  { icon: Icons.Building, label: 'Binary Data Pvt Ltd' },
                  { icon: Icons.GraduationCap, label: 'B.Tech CSE (CGC)' },
                  { icon: Icons.Server, label: 'PHP & Laravel MVC' },
                  { icon: Icons.Smartphone, label: 'React.js Frontend' },
                  { icon: Icons.Database, label: 'MySQL Databases' },
                  { icon: Icons.Sparkles, label: 'AI & RAG Pipelines' },
                ].map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-blue-100 bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs backdrop-blur-md"
                  >
                    <Icon size={13} className="text-blue-600" />
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={400}>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-b from-blue-600 to-blue-700 px-5 text-xs font-bold text-white shadow-md shadow-blue-600/30 transition-all hover:-translate-y-0.5 hover:from-blue-500 hover:to-blue-700"
                >
                  <span>Explore Projects Done</span>
                  <Icons.ArrowRight size={14} />
                </button>

                <button
                  type="button"
                  onClick={() => setPreviewModal('resume')}
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200/90 bg-white/90 px-4 text-xs font-bold text-slate-800 shadow-sm backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700"
                >
                  <Icons.Download size={14} className="text-blue-600" />
                  <span>Download CV (PDF)</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200/90 bg-white/90 px-3.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:text-blue-700"
                >
                  {copiedEmail ? <Icons.Check size={13} className="text-emerald-600" /> : <Icons.Copy size={13} />}
                  <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
                </button>
              </div>
            </RevealOnScroll>
          </div>

          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <RevealOnScroll delay={300} className="relative w-full max-w-[360px]">
              <div className="mx-auto flex h-[580px] w-full max-w-[340px] flex-col overflow-hidden rounded-[40px] border-[7px] border-slate-900 bg-white shadow-[0_20px_50px_-15px_rgba(30,58,138,0.25)] [transform:translateZ(0)]">
                <div className="relative z-20 flex h-10 shrink-0 items-center justify-between bg-white px-5 pt-1 text-slate-950">
                  <span className="text-[12px] font-bold tracking-tight">9:41</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1.5 h-5 w-[76px] -translate-x-1/2 rounded-full bg-slate-950"
                  />
                  <span className="flex items-center gap-1.5" aria-label="Status indicators">
                    <svg aria-hidden="true" viewBox="0 0 16 12" className="h-3 w-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M1 3.5a11 11 0 0 1 14 0M3.5 6a7 7 0 0 1 9 0M6 8.5a3 3 0 0 1 4 0" />
                      <circle cx="8" cy="10.5" r=".8" className="fill-current stroke-none" />
                    </svg>
                    <svg aria-hidden="true" viewBox="0 0 22 12" className="h-3 w-[20px]">
                      <rect x=".75" y=".75" width="18" height="10.5" rx="2.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M20.25 4v4a2 2 0 0 0 0-4Z" fill="currentColor" />
                      <rect x="2.5" y="2.5" width="15" height="7" rx="1" fill="currentColor" />
                    </svg>
                  </span>
                </div>

                <div className="relative flex flex-1 flex-col overflow-y-auto bg-slate-50/70 p-4 text-xs">
                  {/* Phone preview card - Online CV Profile */}
                  <div className="rounded-2xl border border-white bg-white p-3.5 shadow-sm">
                    <div className="flex items-center gap-3">
                      <img
                        src={IMAGES.photo}
                        alt="Taranveer Singh"
                        className="h-12 w-12 rounded-2xl object-cover shadow-sm ring-2 ring-blue-500/20"
                      />
                      <div>
                        <div className="flex items-center gap-1">
                          <h2 className="font-serif text-sm font-bold text-slate-900">Taranveer Singh</h2>
                          <Icons.ShieldCheck size={14} className="text-blue-600" />
                        </div>
                        <p className="text-[10px] font-bold text-blue-600">Jr. Web Developer • Binary Data</p>
                        <p className="text-[9px] text-slate-500">Mohali, Punjab • B.Tech CSE</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-xl border border-blue-100 bg-white p-2.5">
                      <span className="text-[10px] font-bold text-slate-400">Employment</span>
                      <p className="mt-0.5 text-sm font-bold text-blue-700">Full-Time</p>
                      <p className="text-[9px] text-slate-500">Binary Data Pvt Ltd</p>
                    </div>
                    <div className="rounded-xl border border-emerald-100 bg-white p-2.5">
                      <span className="text-[10px] font-bold text-slate-400">Main Project</span>
                      <p className="mt-0.5 text-sm font-bold text-[#356447]">ShareBills</p>
                      <p className="text-[9px] text-emerald-600 font-bold">Web &amp; Mobile</p>
                    </div>
                  </div>

                  <div className="mt-3 rounded-2xl border border-white bg-white p-3 shadow-xs">
                    <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Core Competencies
                      </span>
                      <span className="text-[9px] font-bold text-blue-600">Verified</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {['PHP 8', 'Laravel', 'React.js', 'MySQL', 'Shopify Liquid', 'RAG AI'].map((t) => (
                        <span key={t} className="rounded-lg bg-blue-50 px-2 py-0.5 text-[9px] font-semibold text-blue-800">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* ShareBills Green Badge Highlight */}
                  <div className="mt-3 rounded-2xl border border-[#BDD2C1] bg-[#EEF4EF] p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#356447]">ShareBills Platform</span>
                      <span className="rounded-full bg-emerald-600 px-1.5 py-0.2 text-[8px] font-bold text-white">LIVE</span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-slate-900">Roommate Expense Manager</p>
                    <p className="text-[10px] text-slate-600">Smart bill splits, in-chat disputes &amp; UPI links.</p>
                    <a
                      href="https://sharebills.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-[#356447] hover:underline"
                    >
                      <span>sharebills.in</span>
                      <Icons.ExternalLink size={10} />
                    </a>
                  </div>

                  <div className="mt-auto pt-3">
                    <button
                      type="button"
                      onClick={() => setPreviewModal('resume')}
                      className="flex h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 text-xs font-bold text-white shadow-xs hover:bg-blue-700"
                    >
                      <Icons.FileText size={13} />
                      <span>View Complete CV</span>
                    </button>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>
  );
}
