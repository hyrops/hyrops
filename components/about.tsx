const principles = [
  {
    number: "01",
    title: "Business-first thinking",
    description:
      "We begin with your goals, then shape the technology decisions around them.",
  },
  {
    number: "02",
    title: "Engineering discipline",
    description:
      "We create reliable systems with clear processes, quality standards, and maintainable code.",
  },
  {
    number: "03",
    title: "Long-term partnership",
    description:
      "We stay focused on practical value as your technology, teams, and ambitions evolve.",
  },
];

export default function About() {
  return (
    <section id="about" className="overflow-hidden bg-slate-50 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              About Hyrops
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
              A dependable partner for digital progress.
            </h2>

            <div className="mt-10 border-l-2 border-cyan-400 pl-6">
              <p className="text-xl leading-9 text-slate-700">
                Hyrops IT Services helps businesses build secure, scalable and
                modern digital solutions using cloud technologies, DevOps
                automation and software engineering.
              </p>
            </div>

            <a
              href="#contact"
              className="mt-10 inline-flex items-center rounded-full bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2"
            >
              Start a conversation
              <span aria-hidden="true" className="ml-3 text-lg">
                →
              </span>
            </a>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -right-8 -top-14 select-none text-[7rem] font-bold leading-none tracking-[-0.1em] text-slate-200/70 sm:text-[10rem]"
            >
              H
            </div>

            <div className="relative space-y-4">
              {principles.map((principle) => (
                <article
                  key={principle.number}
                  className="group grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/10 sm:grid-cols-[4rem_1fr] sm:p-8"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-[#2563EB] transition duration-300 group-hover:bg-[#2563EB] group-hover:text-white sm:size-16">
                    {principle.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-[#0F172A]">
                      {principle.title}
                    </h3>

                    <p className="mt-3 max-w-xl leading-7 text-slate-600">
                      {principle.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-3">
          <p className="text-sm leading-7 text-slate-500">
            <span className="block font-semibold text-[#0F172A]">
              Cloud transformation
            </span>
            Modernize infrastructure and applications with confidence.
          </p>

          <p className="text-sm leading-7 text-slate-500">
            <span className="block font-semibold text-[#0F172A]">
              Delivery excellence
            </span>
            Improve speed, quality, and visibility across software delivery.
          </p>

          <p className="text-sm leading-7 text-slate-500">
            <span className="block font-semibold text-[#0F172A]">
              Sustainable systems
            </span>
            Build maintainable technology foundations for long-term growth.
          </p>
        </div>
      </div>
    </section>
  );
}