import * as Icons from 'lucide-react';

export default function FaqSection(props) {
  const { RevealOnScroll, portfolioFaqs, openFaq, setOpenFaq } = props;
  return (
    <section id="faq" className="relative z-10 mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <RevealOnScroll className="text-center">
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700">
            Questions
          </span>
          <h2 className="font-serif mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </RevealOnScroll>

        <div className="mx-auto mt-8 max-w-[920px] space-y-3">
          {portfolioFaqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <RevealOnScroll key={item.q} delay={idx * 70}>
                <div className="rounded-2xl border border-white bg-white/90 p-4 shadow-xs backdrop-blur-xl transition-all duration-300 hover:shadow-md">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left outline-none"
                  >
                    <span className="font-serif text-sm font-bold text-slate-900">{item.q}</span>
                    <Icons.ChevronDown
                      size={18}
                      className={`flex-shrink-0 text-slate-500 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="mt-2.5 border-t border-slate-100 pt-2.5">
                      <p className="text-xs leading-relaxed text-slate-600">{item.a}</p>
                    </div>
                  )}
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>
  );
}
