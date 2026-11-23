import * as Icons from 'lucide-react';

export default function DesktopPreviewSection(props) {
  const { LandingSectionGraphic, RevealOnScroll } = props;
  return (
    <section id="desktop-preview" className="relative z-10 mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <LandingSectionGraphic />
        <RevealOnScroll className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:flex-nowrap lg:items-end lg:gap-8">
          <div>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700">
              Desktop Dashboard • MacBook Preview
            </span>
            <h2 className="font-serif mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              ShareBills on the Big Screen
            </h2>
            <p className="mt-2.5 max-w-xl text-xs sm:text-sm leading-relaxed text-slate-600">
              See your spaces, recent activity, balances, and rent settlements together in the Sharebills desktop workspace.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={150} className="mt-7">
          <div className="mx-auto max-w-[1180px] px-1 sm:px-4">
            <div className="relative rounded-t-[18px] border-[10px] border-b-0 border-[#101113] bg-[#101113] shadow-[0_24px_50px_-22px_rgba(15,23,42,0.5)] sm:rounded-t-[24px] sm:border-[14px] sm:border-b-0">
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[-1px] z-10 flex h-4 w-28 -translate-x-1/2 items-center justify-center gap-2 rounded-b-xl border-x border-b border-[#34373b] bg-[#101113] sm:h-5 sm:w-40"
              >
                <span className="h-1 w-1 rounded-full bg-[#30343a]" />
                <span className="h-1.5 w-1.5 rounded-full border border-[#30343a] bg-[#17191c]" />
              </div>
              <img
                src="/assets/dashboard.png"
                alt="Sharebills desktop dashboard with workspace navigation, balances, recent activity, and rent settlements"
                className="block h-auto w-full rounded-t-[6px] sm:rounded-t-[10px]"
              />
            </div>
            <div
              aria-hidden="true"
              className="relative mx-auto -mt-px flex h-5 w-full items-center justify-center rounded-b-[5px] bg-[#101113] text-[8px] font-medium tracking-wide text-slate-400 sm:h-6 sm:text-[10px]"
            >
              MacBook Air
            </div>
          </div>
        </RevealOnScroll>
      </section>
  );
}
