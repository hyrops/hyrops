const outcomes = [
  "Cloud-native delivery",
  "DevOps automation",
  "Modern software engineering",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#0F172A] px-6 pt-20 sm:px-10 lg:px-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_42%,rgba(6,182,212,0.28),transparent_20%),radial-gradient(circle_at_88%_66%,rgba(37,99,235,0.5),transparent_28%),radial-gradient(circle_at_68%_100%,rgba(124,58,237,0.35),transparent_32%)]"
      />

      <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
        <div className="relative z-10">
          <p className="text-sm font-semibold tracking-[0.22em] text-cyan-400 uppercase">
            Hyrops IT Services
          </p>

          <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Engineering
            <br />
            Digital Excellence
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
            Helping businesses accelerate digital transformation through Cloud,
            DevOps and Modern Software Development.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-[#0F172A]"
            >
              Book Consultation
              <span aria-hidden="true" className="ml-3 text-lg">
                →
              </span>
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:border-cyan-400 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-[#0F172A]"
            >
              Explore Services
            </a>
          </div>
        </div>

        <div
          aria-label="Abstract cloud and DevOps illustration"
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 scale-110 rounded-full bg-cyan-400/20 blur-3xl"
          />

          <div className="relative aspect-square">
            <div className="absolute inset-[12%] rounded-full border border-cyan-200/30" />
            <div className="absolute inset-[22%] rounded-full border border-blue-300/30" />
            <div className="absolute inset-[34%] rounded-full border border-white/20" />

            <div className="absolute left-[12%] top-[20%] size-3 rounded-full bg-cyan-300 shadow-[0_0_25px_8px_rgba(103,232,249,0.45)]" />
            <div className="absolute right-[14%] top-[30%] size-4 rounded-full bg-blue-400 shadow-[0_0_30px_10px_rgba(96,165,250,0.45)]" />
            <div className="absolute bottom-[18%] left-[27%] size-3 rounded-full bg-violet-400 shadow-[0_0_25px_8px_rgba(167,139,250,0.45)]" />

            <div className="absolute inset-[26%] flex items-center justify-center rounded-[2rem] border border-white/20 bg-slate-950/50 shadow-2xl shadow-blue-950/60 backdrop-blur-md">
              <svg
                viewBox="0 0 160 160"
                role="img"
                aria-label="Cloud infrastructure symbol"
                className="size-36 text-cyan-300 sm:size-44"
              >
                <path
                  d="M47 118h67c19 0 34-14 34-32 0-17-13-30-30-32C113 35 97 22 78 22c-21 0-39 15-43 35-14 2-25 14-25 29 0 18 16 32 37 32Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  d="M54 86h52M64 68l16-14 16 14M64 104l16 14 16-14"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="4"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {outcomes.map((outcome, index) => (
            <div key={outcome} className="flex items-center gap-4 py-6 sm:px-8">
              <span className="text-sm font-semibold text-cyan-400">
                0{index + 1}
              </span>

              <p className="text-sm font-medium text-slate-200">{outcome}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}