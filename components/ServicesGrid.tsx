// components/ServicesGrid.tsx
import Link from "next/link";

export default function ServicesGrid() {
  return (
    <section id="services-grid" className="py-16 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">Our Core Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: Cloud Engineering */}
        <div className="group relative overflow-hidden bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div aria-hidden="true" className="absolute -top-20 -right-20 size-48 rounded-full bg-cyan-400/15 blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />
          <div className="flex items-center mb-4">
            <div className="mr-3 text-blue-600 text-2xl">☁️</div>
            <h3 className="text-xl font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition">Cloud Engineering</h3>
          </div>
          <p className="flex-grow text-slate-600 text-sm leading-relaxed">Architect and migrate to robust Azure cloud infrastructures tailored to your business needs.</p>
          <Link href="/services" className="mt-4 font-semibold text-xs text-[#2563EB] hover:text-cyan-600">Learn more →</Link>
        </div>
        {/* Card 2: DevOps & CI/CD */}
        <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col">
          <div className="flex items-center mb-4">
            <div className="mr-3 text-green-600 text-2xl">⚙️</div>
            <h3 className="text-xl font-semibold">DevOps & CI/CD</h3>
          </div>
          <p className="flex-grow text-gray-700">Accelerate delivery with automated pipelines in Azure DevOps, GitHub Actions, or Jenkins.</p>
          <a href="#devops" className="mt-4 font-medium text-green-600 hover:underline">Learn more →</a>
        </div>
        {/* Card 3: Kubernetes & Containers */}
        <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col">
          <div className="flex items-center mb-4">
            <div className="mr-3 text-indigo-600 text-2xl">🐳</div>
            <h3 className="text-xl font-semibold">Kubernetes & Containers</h3>
          </div>
          <p className="flex-grow text-gray-700">Deploy and scale containerized applications with AKS, Docker, Helm, and Kubernetes expertise.</p>
          <a href="#containers" className="mt-4 font-medium text-indigo-600 hover:underline">Learn more →</a>
        </div>
        {/* Card 4: Platform Engineering */}
        <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col">
          <div className="flex items-center mb-4">
            <div className="mr-3 text-purple-600 text-2xl">🛠️</div>
            <h3 className="text-xl font-semibold">Platform Engineering</h3>
          </div>
          <p className="flex-grow text-gray-700">Design infrastructure-as-code with Terraform, Bicep, and scalable platform solutions.</p>
          <a href="#platform-engineering" className="mt-4 font-medium text-purple-600 hover:underline">Learn more →</a>
        </div>
        {/* Card 5: Application Development */}
        <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col">
          <div className="flex items-center mb-4">
            <div className="mr-3 text-red-600 text-2xl">💻</div>
            <h3 className="text-xl font-semibold">Application Development</h3>
          </div>
          <p className="flex-grow text-gray-700">Build modern web and mobile apps using Next.js, React, .NET, and Node.js.</p>
          <a href="#app-development" className="mt-4 font-medium text-red-600 hover:underline">Learn more →</a>
        </div>
        {/* Card 6: Managed Services */}
        <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col">
          <div className="flex items-center mb-4">
            <div className="mr-3 text-yellow-600 text-2xl">🔧</div>
            <h3 className="text-xl font-semibold">Managed Services</h3>
          </div>
          <p className="flex-grow text-gray-700">24×7 monitoring, incident response, and ongoing optimization for your cloud environment.</p>
          <a href="#managed-services" className="mt-4 font-medium text-yellow-600 hover:underline">Learn more →</a>
        </div>
      </div>
    </section>
  );
}
