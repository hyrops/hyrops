const services = [
  {
    number: "01",
    title: "Cloud Solutions",
    description:
      "Scalable cloud platforms built to improve reliability, agility, and business performance.",
  },
  {
    number: "02",
    title: "Azure DevOps",
    description:
      "Automated delivery workflows that help teams release secure software faster and more confidently.",
  },
  {
    number: "03",
    title: "Website Development",
    description:
      "High-performance digital experiences designed to communicate clearly and convert effectively.",
  },
  {
    number: "04",
    title: "Application Development",
    description:
      "Purpose-built web applications that solve real operational and customer experience challenges.",
  },
  {
    number: "05",
    title: "Managed Services",
    description:
      "Proactive support and monitoring that keep your critical systems stable, secure, and available.",
  },
  {
    number: "06",
    title: "Cloud Migration",
    description:
      "Structured cloud migrations that reduce risk, protect continuity, and unlock modern capabilities.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 border-b border-slate-200 pb-12 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              What we do
            </p>

            <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
              Technology expertise that creates momentum.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            Hyrops combines cloud strategy, delivery automation, and modern
            software engineering to turn technology into a dependable
            advantage for your business.
          </p>
        </div>

        <div className="grid border-l border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative min-h-80 border-b border-r border-slate-200 bg-white p-7 transition duration-300 hover:z-10 hover:-translate-y-1 hover:border-transparent hover:bg-[#0F172A] hover:shadow-2xl hover:shadow-slate-900/20 sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="text-sm font-semibold text-[#2563EB] transition duration-300 group-hover:text-cyan-300">
                  {service.number}
                </span>

                <span className="flex size-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition duration-300 group-hover:border-cyan-300 group-hover:bg-cyan-300 group-hover:text-[#0F172A]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="size-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 17 17 7M7 7h10v10"
                    />
                  </svg>
                </span>
              </div>

              <div className="absolute bottom-8 left-7 right-7 sm:left-8 sm:right-8">
                <h3 className="text-2xl font-semibold tracking-tight text-[#0F172A] transition duration-300 group-hover:text-white">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600 transition duration-300 group-hover:text-slate-300">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center text-sm font-semibold text-[#2563EB] transition duration-300 hover:text-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 group-hover:text-cyan-300"
                >
                  Discuss this service
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}