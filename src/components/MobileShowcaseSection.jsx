import * as Icons from 'lucide-react';

export default function MobileShowcaseSection(props) {
  const { RevealOnScroll, setIsCarouselPaused, isCarouselPaused, handleTouchStart, handleTouchEnd, handlePrevCarousel, handleNextCarousel, dashboardSlides, getCarouselSlideStyle, activeCarouselIndex, setActiveCarouselIndex } = props;
  return (
    <section
        id="mobile-showcase"
        className="relative z-10 w-full overflow-hidden bg-white py-16"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <RevealOnScroll className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
            <div className="text-center sm:text-left">
              <span className="rounded-full border border-[#BDD2C1] bg-[#EEF4EF]/80 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#3E7754]">
                Mobile-First Experience
              </span>
              <h2 className="font-serif mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
                Designed like a native iOS &amp; Android app
              </h2>
              <p className="mt-2 max-w-2xl text-xs sm:text-sm text-slate-600">
                Explore the Sharebills mobile experience, from your Overview and Spaces to group Chat, Quick Expense, and Settlements.
              </p>
            </div>

            {/* PAUSE CAROUSEL BUTTON AT RIGHT TOP */}
            <button
              type="button"
              onClick={() => setIsCarouselPaused((paused) => !paused)}
              aria-label={isCarouselPaused ? 'Resume carousel autoplay' : 'Pause carousel autoplay'}
              aria-pressed={isCarouselPaused}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-blue-400 hover:text-blue-600 shrink-0"
            >
              {isCarouselPaused ? <Icons.Play size={13} /> : <Icons.Pause size={13} />}
              <span>{isCarouselPaused ? 'Resume Slideshow' : 'Pause Slideshow'}</span>
            </button>
          </RevealOnScroll>

          <div
            className="relative mx-auto mt-8 w-full select-none sm:mt-10"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="pointer-events-none absolute inset-x-0 top-1/2 z-40 flex -translate-y-1/2 items-center justify-between px-2 sm:px-6">
              <button
                type="button"
                onClick={handlePrevCarousel}
                aria-label="Previous screen"
                className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/90 bg-white/85 text-slate-800 shadow-xl backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:bg-white hover:text-[#3E7754] active:scale-95"
              >
                <Icons.ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={handleNextCarousel}
                aria-label="Next screen"
                className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/90 bg-white/85 text-slate-800 shadow-xl backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:bg-white hover:text-[#3E7754] active:scale-95"
              >
                <Icons.ChevronRight size={22} />
              </button>
            </div>

            <div
              className="relative mx-auto h-[650px] w-full max-w-[1100px] sm:h-[700px]"
              style={{ perspective: '1300px' }}
              onClick={(event) => {
                if (window.innerWidth < 640 || event.target.closest('[data-carousel-slide], button')) return;
                const { left, right, width } = event.currentTarget.getBoundingClientRect();
                const sideWidth = Math.max(0, (width - 310) / 2);
                if (event.clientX < left + sideWidth) handlePrevCarousel();
                if (event.clientX > right - sideWidth) handleNextCarousel();
              }}
            >
              <div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
                {dashboardSlides.map((slide, index) => {
                  const style = getCarouselSlideStyle(index);
                  const isActive = index === activeCarouselIndex;
                  const Icon = slide.icon;

                  return (
                    <div
                      key={slide.id}
                      data-carousel-slide={slide.id}
                      onClick={() => setActiveCarouselIndex(index)}
                      style={style}
                      className="absolute left-1/2 top-1/2 w-[280px] cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] sm:w-[310px]"
                    >
                      <div
                        className={`mx-auto mb-2.5 flex w-max items-center gap-1.5 rounded-full border px-3 py-1 shadow-md transition-all duration-500 ${
                          isActive
                            ? 'scale-105 border-[#9AB99F] bg-white text-[#3E7754]'
                            : 'scale-95 border-white/80 bg-white/70 text-slate-600'
                        }`}
                      >
                        <Icon size={12} className={isActive ? 'text-[#3E7754]' : 'text-slate-400'} />
                        <span className="text-[10px] font-extrabold uppercase tracking-wider">
                          {slide.tag}
                        </span>
                      </div>

                      <div
                        className={`group relative overflow-hidden rounded-[44px] border-[9px] border-slate-900 bg-white transition-all duration-500 ${
                          isActive
                            ? 'shadow-[0_25px_60px_-15px_rgba(20,41,29,0.35)] ring-4 ring-[#63B686]/30'
                            : 'shadow-xl hover:shadow-2xl'
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute left-1/2 top-2 z-30 h-6 w-[76px] -translate-x-1/2 rounded-full bg-slate-950"
                        />
                        <div className="relative h-[568px] overflow-hidden bg-white sm:h-[634px]">
                          <img
                            src={slide.imageKey}
                            alt={`${slide.tag} mobile dashboard screen`}
                            className="block h-full w-full object-cover object-top"
                          />
                        </div>
                        {!isActive && (
                          <div className="pointer-events-none absolute inset-0 rounded-[35px] bg-slate-900/10 backdrop-blur-[0.5px] transition-opacity duration-500" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mx-auto mt-6 w-full max-w-xl px-4 text-center">
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${dashboardSlides[activeCarouselIndex].badgeColor}`}>
                <Icons.Sparkles size={12} />
                {dashboardSlides[activeCarouselIndex].tag}
              </span>
              <h3 className="font-serif mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
                {dashboardSlides[activeCarouselIndex].title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                {dashboardSlides[activeCarouselIndex].desc}
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <a
                  href="https://sharebills.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#3E7754] px-4 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#356447]"
                >
                  <span>Open Live ShareBills App</span>
                  <Icons.ExternalLink size={12} />
                </a>
                <a
                  href="https://sharebills.in/sharebills.apk"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#BDD2C1] bg-white px-4 py-1.5 text-xs font-bold text-[#356447] shadow-sm transition hover:bg-[#EEF4EF]"
                >
                  <Icons.Download size={13} />
                  <span>Download Android APK</span>
                </a>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-2 px-3">
              {dashboardSlides.map((slide, index) => {
                const Icon = slide.icon;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveCarouselIndex(index)}
                    aria-pressed={index === activeCarouselIndex}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      index === activeCarouselIndex
                        ? 'bg-[#3E7754] text-white shadow-md shadow-[#3E7754]/25'
                        : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Icon size={13} />
                    {slide.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
  );
}
