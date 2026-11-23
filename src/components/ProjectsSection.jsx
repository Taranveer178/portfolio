import * as Icons from 'lucide-react';

export default function ProjectsSection(props) {
  const { RevealOnScroll, portfolioProjects, setPreviewModal, scrollToSection } = props;
  return (
    <section
        id="projects"
        className="relative z-10 mx-auto max-w-[1200px] px-4 py-16 before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-white before:content-[''] sm:px-6"
      >
        <RevealOnScroll className="text-center">
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700">
            Technical Portfolio
          </span>
          <h2 className="font-serif mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
            Selected Projects
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs text-slate-600 sm:text-sm">
            A few things I have built. Select a project to see its details.
          </p>
        </RevealOnScroll>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioProjects.map((project, index) => (
            <RevealOnScroll key={project.id} delay={index * 50}>
              <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md">
                <span className="w-fit rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-blue-700">
                  {project.badge}
                </span>
                <h3 className="font-serif mt-3 text-base font-bold leading-snug text-slate-900">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-slate-600">
                  {project.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-600">
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-500">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewModal({ type: 'project', project })}
                  className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-blue-700 transition hover:text-blue-900"
                >
                  View details
                  <Icons.ArrowRight size={14} />
                </button>
              </article>
            </RevealOnScroll>
          ))}
          <RevealOnScroll delay={portfolioProjects.length * 50}>
            <article className="flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white shadow-lg shadow-blue-900/15">
              <div>
                <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-blue-50">
                  Have an idea?
                </span>
                <h3 className="font-serif mt-4 text-xl font-bold leading-snug">
                  Let’s build something useful.
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-blue-100">
                  From web apps and social platforms to AI tools, I enjoy turning thoughtful ideas into real projects.
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-blue-700 transition hover:bg-blue-50"
              >
                Discuss a project
                <Icons.ArrowRight size={14} />
              </button>
            </article>
          </RevealOnScroll>
        </div>
      </section>
  );
}
