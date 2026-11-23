import * as Icons from 'lucide-react';

export default function DownloadSection(props) {
  const { RevealOnScroll, IMAGES, setPreviewModal, scrollToSection } = props;
  return (
    <section id="download-section" className="relative z-10 mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
        <RevealOnScroll className="relative z-10 rounded-[32px] border border-blue-800 bg-[#0F1E36] p-6 text-white shadow-2xl sm:p-10">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
              <img
                src={IMAGES.photo}
                alt="Taranveer Singh"
                className="h-16 w-16 flex-shrink-0 rounded-2xl border-2 border-blue-400/30 object-cover shadow-xl"
              />
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-200">
                  <Icons.ShieldCheck size={13} /> Verified Curriculum Vitae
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
                onClick={() => setPreviewModal('resume')}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-xs font-bold text-white shadow-md transition hover:bg-blue-500 sm:text-sm"
              >
                <Icons.Download size={15} />
                <span>Download CV (PDF)</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/20 sm:text-sm"
              >
                <Icons.Mail size={15} />
                <span>Get in Touch</span>
              </button>
            </div>
          </div>
        </RevealOnScroll>
      </section>
  );
}
