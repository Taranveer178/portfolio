import * as Icons from 'lucide-react';

export default function ContactSection(props) {
  const { RevealOnScroll, contactSubmitted, setContactSubmitted, handleContactSubmit, contactError, contactSubmitting } = props;
  return (
    <section id="contact" className="relative z-10 mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <RevealOnScroll className="text-center">
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700">
            Connect
          </span>
          <h2 className="font-serif mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Get in Touch
          </h2>
          <p className="mx-auto mt-1.5 max-w-lg text-xs sm:text-sm text-slate-600">
            For peer networking, technical discussions, or professional queries.
          </p>
        </RevealOnScroll>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Coordinates */}
          <div className="space-y-4 lg:col-span-5">
            <div className="h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-5 py-5 sm:px-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Available to connect
                </span>
                <h3 className="font-serif mt-3 text-xl font-bold tracking-tight text-slate-900">
                  Direct Coordinates
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Professional inquiries and developer networking.
                </p>
              </div>

              <div className="space-y-2.5 p-4 sm:p-5">
                <a
                  href="mailto:staranveer178@gmail.com"
                  className="group flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 transition hover:border-blue-200 hover:bg-blue-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-100">
                    <Icons.Mail size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Email</span>
                    <span className="mt-0.5 block truncate text-xs font-semibold text-slate-800">staranveer178@gmail.com</span>
                  </div>
                  <Icons.ArrowRight size={15} className="shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-blue-600" />
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 transition hover:border-emerald-200 hover:bg-emerald-50/60">
                  <a
                    href="tel:+916283945840"
                    className="group flex min-w-0 flex-1 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-100">
                      <Icons.Phone size={16} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Phone</span>
                      <span className="mt-0.5 block text-xs font-semibold text-slate-800">+91 62839 45840</span>
                    </span>
                  </a>
                  <a
                    href="https://wa.me/916283945840"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Message Taranveer on WhatsApp"
                    title="Message on WhatsApp"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition hover:bg-emerald-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    <Icons.MessageSquare size={16} />
                  </a>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-xs">
                      <Icons.MapPin size={16} />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Location</span>
                      <p className="mt-0.5 text-xs font-semibold leading-snug text-slate-800">Mohali / Punjab, India</p>
                    </div>
                  </div>

                  <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-xs">
                      <Icons.Building size={16} />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Company</span>
                      <p className="mt-0.5 text-xs font-semibold leading-snug text-slate-800">Binary Data Pvt Ltd</p>
                    </div>
                  </div>
                </div>

              <div className="flex items-center justify-around border-t border-slate-100 pt-4">
                <a
                  href="https://github.com/Taranveer178"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600"
                >
                  <Icons.CodeXml size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/taranveer-singh-2445871b6/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600"
                >
                  <Icons.LinkIcon size={15} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://sharebills.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600"
                >
                  <Icons.Globe size={15} />
                  <span>ShareBills</span>
                </a>
              </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white bg-white/95 p-6 shadow-sm">
              <h3 className="font-serif text-base font-bold text-slate-900">Send a Note</h3>
              <p className="mt-1 text-xs text-slate-500">
                Reach out for technical conversations, knowledge sharing, or peer connect.
              </p>

              {contactSubmitted ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                  <Icons.CheckCircle2 size={40} className="mx-auto text-emerald-600" />
                  <h4 className="mt-3 text-base font-bold text-emerald-950">Message sent!</h4>
                  <p className="mt-1 text-sm text-emerald-800">Thanks for reaching out. I’ll get back to you soon.</p>
                  <button
                    type="button"
                    onClick={() => setContactSubmitted(false)}
                    className="mt-4 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  action="https://formspree.io/f/xwlpojyk"
                  method="POST"
                  id="contactForm"
                  onSubmit={handleContactSubmit}
                  className="mt-5 space-y-4"
                >
                {contactError && (
                  <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                    {contactError}
                  </p>
                )}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-xs outline-none focus:border-blue-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-xs outline-none focus:border-blue-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700">Message</label>
                  <textarea
                    rows={4}
                    name="message"
                    required
                    placeholder="Hi Taran, wanted to connect regarding your work on ShareBills or web development..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 text-xs outline-none focus:border-blue-500 focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-blue-600 to-blue-700 text-xs font-bold text-white shadow-md shadow-blue-600/25 transition hover:from-blue-500 hover:to-blue-700 disabled:cursor-wait disabled:opacity-70"
                >
                  <span>{contactSubmitting ? 'Sending...' : 'Send Message'}</span>
                  {!contactSubmitting && <Icons.ArrowRight size={14} />}
                </button>
              </form>
              )}
            </div>
          </div>
        </div>
      </section>
  );
}
