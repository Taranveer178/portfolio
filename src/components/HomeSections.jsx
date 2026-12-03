import { Download, Mail, ShieldCheck } from 'lucide-react';

export function SkillsSection({ categories, RevealOnScroll }) {
  return (
    <section id="skills" className="relative z-10 mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
      <RevealOnScroll className="text-center">
        <span className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700">
          Skills &amp; Tools
        </span>
        <h2 className="font-serif mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Technical Stack Overview
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-xs sm:text-sm text-slate-600">
          Languages, frameworks, and web tools I use to build and deploy applications.
        </p>
      </RevealOnScroll>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
            <RevealOnScroll key={category.title} delay={index * 60}>
              <div className="h-full rounded-3xl border border-blue-100 bg-white/95 p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-300">
                <div className="flex items-center gap-3">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${category.color}`}>
                    <Icon size={18} />
                  </span>
                  <h3 className="font-serif text-sm font-bold text-slate-900">{category.title}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}

export function ResumeDownloadSection({ image, RevealOnScroll, onPreview, onNavigate }) {
  return (
    <section id="download-section" className="relative z-10 mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      <RevealOnScroll className="relative z-10 rounded-[32px] border border-blue-800 bg-[#0F1E36] p-6 text-white shadow-2xl sm:p-10">
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <img
              src={image}
              alt="Taranveer Singh"
              className="h-16 w-16 flex-shrink-0 rounded-2xl border-2 border-blue-400/30 object-cover shadow-xl"
            />
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-200">
                <ShieldCheck size={13} /> Verified Curriculum Vitae
              </div>
              <h2 className="font-serif mt-2 text-xl font-bold text-white sm:text-2xl">
                Download Taranveer's Complete Resume
              </h2>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-blue-100/80 sm:text-sm">
                Review my complete employment history at Binary Data Pvt Ltd, academic degree from CGC, and verified technical skills.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onPreview('resume')}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-xs font-bold text-white shadow-md transition hover:bg-blue-500 sm:text-sm"
            >
              <Download size={15} />
              <span>Download CV (PDF)</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/20 sm:text-sm"
            >
              <Mail size={15} />
              <span>Get in Touch</span>
            </button>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

