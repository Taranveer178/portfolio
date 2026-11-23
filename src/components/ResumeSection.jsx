import * as Icons from 'lucide-react';

export default function ResumeSection(props) {
  const { LandingSectionGraphic, RevealOnScroll, setPreviewModal } = props;
  return (
    <section
        id="resume"
        className="relative z-10 border-y border-blue-100 bg-[#EEF4FB] px-4 py-16 sm:px-6"
      >
        <LandingSectionGraphic />
        <div className="mx-auto max-w-[1200px]">
          <RevealOnScroll className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="rounded-full border border-blue-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700">
                Curriculum Vitae
              </span>
              <h2 className="font-serif mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
                Online CV &amp; Experience
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                Summary of professional employment, education, and technical background.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPreviewModal('resume')}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Icons.Download size={14} />
              <span>Download CV (PDF)</span>
            </button>
          </RevealOnScroll>

          {/* 2-Column Resume Format */}
          <div className="resume-grid mt-10">
            {/* Left: Work Experience & Education */}
            <div className="resume-column resume-column-left">
              {/* Professional Experience Box */}
              <div className="resume-card resume-experience rounded-3xl border border-white/90 bg-white/95 p-6 shadow-sm">
                <div className="flex items-center gap-2 text-blue-700 pb-3 border-b border-slate-100">
                  <Icons.Briefcase size={18} />
                  <h3 className="font-serif text-base font-bold text-slate-900">Work Experience</h3>
                </div>

                <div className="mt-4 space-y-6">
                  {/* Job: Binary Data Pvt Ltd */}
                  <div className="relative pl-5 border-l-2 border-blue-500">
                    <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-blue-600 ring-4 ring-blue-100" />
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h4 className="text-sm font-bold text-slate-900">Jr. Web Developer (Full-Time)</h4>
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                        Sept 2025 — Present
                      </span>
                    </div>
                    <p className="text-xs font-medium text-slate-500">Binary Data Pvt Ltd — Mohali, Punjab</p>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600 list-disc list-inside">
                      <li>Developing, maintaining, and scaling responsive web applications and solutions.</li>
                      <li>Engineering custom Core PHP and Laravel modules with normalized MySQL relational databases.</li>
                      <li>Designing modern frontend interfaces using React.js and Tailwind CSS.</li>
                      <li>Managing CMS platforms including custom Shopify (Liquid) and WordPress/WooCommerce templates.</li>
                      <li>Administering website deployment pipelines: cPanel, DNS management, Cloudflare, and SSL provisioning.</li>
                    </ul>
                  </div>

                </div>
              </div>

              {/* Education Box */}
              <div className="resume-card resume-education rounded-3xl border border-white/90 bg-white/95 p-6 shadow-sm">
                <div className="flex items-center gap-2 text-blue-700 pb-3 border-b border-slate-100">
                  <Icons.GraduationCap size={18} />
                  <h3 className="font-serif text-base font-bold text-slate-900">Education</h3>
                </div>

                <div className="mt-4 relative pl-5 border-l-2 border-blue-500">
                  <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-blue-600 ring-4 ring-blue-100" />
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <h4 className="text-sm font-bold text-slate-900">B.Tech in Computer Science &amp; Engineering</h4>
                    <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">Graduated</span>
                  </div>
                  <p className="text-xs font-medium text-slate-500">Chandigarh Group of Colleges (CGC)</p>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    Coursework and fundamentals: Data Structures, Algorithms, Relational Database Management Systems (MySQL), Object-Oriented Software Design, Operating Systems, and Web Engineering.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Technical Summary & Contact Details */}
            <div className="resume-column resume-column-right">
              {/* Technical Skills Summary */}
              <div className="resume-card resume-inventory rounded-3xl border border-white/90 bg-white/95 p-6 shadow-sm">
                <h3 className="font-serif text-base font-bold text-slate-900">Technical Inventory</h3>
                <p className="mt-1 text-xs text-slate-500">Core technologies used on daily production work.</p>

                <div className="mt-4 space-y-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Backend Development</span>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {['Core PHP 8', 'Laravel MVC', 'MySQL 3NF', 'REST APIs', 'Session Security'].map((s) => (
                        <span key={s} className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-800">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Frontend &amp; UI</span>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {['React.js', 'JavaScript (ES6)', 'Tailwind CSS', 'HTML5 / CSS3', 'PWA'].map((s) => (
                        <span key={s} className="rounded-md bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-800">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">CMS &amp; E-Commerce</span>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {['Shopify Liquid', 'WordPress', 'WooCommerce', 'Wix', 'Squarespace'].map((s) => (
                        <span key={s} className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-800">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">AI &amp; Hosting Operations</span>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {['Python', 'LangChain', 'FAISS', 'Cloudflare Workers', 'cPanel', 'DNS & SSL'].map((s) => (
                        <span key={s} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Contact Card */}
              <div className="resume-card resume-coordinates overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm">
                <div className="bg-gradient-to-r from-blue-700 to-indigo-700 px-5 py-4 text-white">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100">
                        Get in touch
                      </span>
                      <h3 className="font-serif mt-1 text-lg font-bold">Direct Coordinates</h3>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white/90">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                      Available
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-blue-100">
                    Professional inquiries and developer networking.
                  </p>
                </div>

                <div className="grid gap-2.5 p-4 sm:grid-cols-2">
                  <a
                    href="mailto:staranveer178@gmail.com"
                    className="group flex min-w-0 items-center gap-2.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 transition hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                      <Icons.Mail size={15} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Email</span>
                      <span className="mt-0.5 block truncate text-xs font-semibold text-slate-800">staranveer178@gmail.com</span>
                    </span>
                  </a>
                  <div className="flex min-w-0 items-center gap-2 rounded-2xl border border-slate-100 bg-slate-50/70 p-3">
                    <a
                      href="tel:+916283945840"
                      className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                        <Icons.Phone size={15} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Phone</span>
                        <span className="mt-0.5 block truncate text-xs font-semibold text-slate-800">+91 62839 45840</span>
                      </span>
                    </a>
                    <a
                      href="https://wa.me/916283945840"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Message on WhatsApp"
                      title="Message on WhatsApp"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 transition hover:bg-emerald-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                    >
                      <Icons.MessageSquare size={14} />
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                      <Icons.MapPin size={15} />
                    </span>
                    <span>
                      <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Location</span>
                      <span className="mt-0.5 block text-xs font-semibold text-slate-800">Mohali / Punjab, India</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                      <Icons.Building size={15} />
                    </span>
                    <span>
                      <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Company</span>
                      <span className="mt-0.5 block text-xs font-semibold text-slate-800">Binary Data Pvt Ltd</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 px-5 py-3">
                  <a
                    href="https://github.com/Taranveer178"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition hover:text-blue-700"
                  >
                    <Icons.CodeXml size={13} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/taranveer-singh-2445871b6/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition hover:text-blue-700"
                  >
                    <Icons.LinkIcon size={13} />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="https://sharebills.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition hover:text-blue-700"
                  >
                    <Icons.Globe size={13} />
                    <span>ShareBills</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
