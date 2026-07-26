// components/ServiceDetails.tsx
export default function ServiceDetails() {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-8">Service Details</h2>
      <div className="space-y-12 max-w-4xl mx-auto">
        {/* Cloud Engineering Details */}
        <div id="cloud-engineering" className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/3 mb-6 md:mb-0">
            {/* Placeholder image or icon */}
            <div className="w-24 h-24 mx-auto bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl">☁️</div>
          </div>
          <div className="md:w-2/3 md:pl-8">
            <h3 className="text-2xl font-semibold mb-2">Cloud Engineering</h3>
            <p className="text-gray-700 mb-4">
              We design and deploy secure, scalable Azure cloud infrastructures with best practices. Our services include:
            </p>
            <ul className="list-disc list-inside text-gray-700">
              <li>Azure Architecture & Landing Zones</li>
              <li>Cloud Migration Strategy</li>
              <li>Cost & Resource Optimization</li>
              <li>Security & Compliance Design</li>
            </ul>
          </div>
        </div>
        {/* DevOps Details */}
        <div id="devops" className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/3 order-2 md:order-1 mb-6 md:mb-0">
            <div className="w-24 h-24 mx-auto bg-green-600 rounded-full flex items-center justify-center text-white text-3xl">⚙️</div>
          </div>
          <div className="md:w-2/3 md:pr-8 order-1 md:order-2">
            <h3 className="text-2xl font-semibold mb-2">DevOps & CI/CD</h3>
            <p className="text-gray-700 mb-4">
              Implement automated pipelines for faster releases. We specialize in:
            </p>
            <ul className="list-disc list-inside text-gray-700">
              <li>Azure DevOps & Pipelines</li>
              <li>GitHub Actions Workflows</li>
              <li>Container CI/CD (Docker, Kubernetes)</li>
              <li>Infrastructure Automation</li>
            </ul>
          </div>
        </div>
        {/* Add more service detail sections as needed (e.g., Kubernetes, Platform, etc.) */}
      </div>
    </section>
  );
}
