export default function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_8%_25%,rgba(6,182,212,0.18),transparent_26%),radial-gradient(circle_at_92%_75%,rgba(37,99,235,0.35),transparent_30%)]"
      />

      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
            Contact Hyrops
          </p>

          <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Let&apos;s build your next advantage.
          </h2>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
            Tell us where you want to go. We&apos;ll help you find the right
            cloud, DevOps, and software engineering path to get there.
          </p>

          <div className="mt-12 space-y-7 border-l border-white/15 pl-6">
            <div>
              <p className="text-sm font-medium text-slate-400">
                Start with a conversation
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                Strategic. Practical. Focused on outcomes.
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-400">
                Prefer email?
              </p>
              <a
                href="mailto:hello@hyrops.com"
                className="mt-1 inline-flex text-lg font-semibold text-cyan-300 transition hover:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                hello@hyrops.com
              </a>
            </div>
          </div>
        </div>

        <form
          action="#"
          method="post"
          className="rounded-3xl border border-white/10 bg-white p-6 shadow-2xl shadow-black/30 sm:p-8 lg:p-10"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="text-sm font-semibold text-[#0F172A]"
              >
                Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Your name"
                className="mt-2 w-full border-b border-slate-300 bg-transparent px-0 py-3 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-0"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="text-sm font-semibold text-[#0F172A]"
              >
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
                className="mt-2 w-full border-b border-slate-300 bg-transparent px-0 py-3 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-0"
              />
            </div>
          </div>

          <div className="mt-7">
            <label
              htmlFor="phone"
              className="text-sm font-semibold text-[#0F172A]"
            >
              Phone
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 00000 00000"
              className="mt-2 w-full border-b border-slate-300 bg-transparent px-0 py-3 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-0"
            />
          </div>

          <div className="mt-7">
            <label
              htmlFor="message"
              className="text-sm font-semibold text-[#0F172A]"
            >
              Message
            </label>

            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="Tell us about your project, goal, or challenge..."
              className="mt-2 w-full resize-y border-b border-slate-300 bg-transparent px-0 py-3 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-0"
            />
          </div>

          <button
            type="submit"
            className="mt-9 inline-flex w-full items-center justify-center rounded-full bg-[#2563EB] px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2"
          >
            Send Message
            <span aria-hidden="true" className="ml-3 text-lg">
              →
            </span>
          </button>

          <p className="mt-5 text-center text-xs leading-5 text-slate-500">
            By submitting this form, you agree to be contacted by Hyrops IT
            Services regarding your enquiry.
          </p>
        </form>
      </div>
    </section>
  );
}