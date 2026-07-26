const technologies = [
  { name: "Azure", mark: "AZ" },
  { name: "Docker", mark: "DK" },
  { name: "Kubernetes", mark: "K8" },
  { name: "Terraform", mark: "TF" },
  { name: "GitHub", mark: "GH" },
  { name: "Azure DevOps", mark: "AD" },
  { name: "Next.js", mark: "N" },
  { name: "React", mark: "R" },
  { name: "Node.js", mark: "ND" },
  { name: "Linux", mark: "LX" },
];

export default function Technologies() {
  return (
    <section
      id="solutions"
      className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_90%_15%,rgba(37,99,235,0.3),transparent_25%),radial-gradient(circle_at_12%_85%,rgba(6,182,212,0.16),transparent_26%)]"
      />

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
              Technology Stack
            </p>

            <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Built on technology your business can trust.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-300">
            We combine cloud-native platforms and proven engineering tools to
            create systems that are secure, scalable, maintainable, and ready
            for what comes next.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3 lg:grid-cols-5">
          {technologies.map((technology) => (
            <article
              key={technology.name}
              className="group min-h-48 bg-[#0F172A] p-5 transition duration-300 hover:bg-white"
            >
              <div className="flex h-full flex-col justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm font-bold tracking-wide text-cyan-300 transition duration-300 group-hover:border-[#2563EB]/20 group-hover:bg-[#2563EB] group-hover:text-white">
                  {technology.mark}
                </span>

                <div>
                  <p className="text-lg font-semibold tracking-tight text-white transition duration-300 group-hover:text-[#0F172A]">
                    {technology.name}
                  </p>

                  <div className="mt-4 h-px w-8 bg-cyan-400 transition duration-300 group-hover:w-full group-hover:bg-[#2563EB]" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-7 text-slate-400">
            Our technology choices are guided by your business needs, security
            requirements, existing systems, and long-term growth plans.
          </p>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center text-sm font-semibold text-cyan-300 transition hover:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            Talk to an expert
            <span aria-hidden="true" className="ml-2 text-lg">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}