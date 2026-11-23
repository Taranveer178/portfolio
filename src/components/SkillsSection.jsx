import * as Icons from 'lucide-react';

export default function SkillsSection(props) {
  const { RevealOnScroll, skillCategories } = props;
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
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <RevealOnScroll key={cat.title} delay={idx * 60}>
                <div className="h-full rounded-3xl border border-blue-100 bg-white/95 p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-300">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${cat.color}`}>
                      <Icon size={18} />
                    </span>
                    <h3 className="font-serif text-sm font-bold text-slate-900">{cat.title}</h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cat.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-xl border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                      >
                        {s}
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
