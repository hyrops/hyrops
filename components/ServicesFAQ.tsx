// components/ServicesFAQ.tsx
export default function ServicesFAQ() {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h3 className="font-semibold">What cloud platforms do you support?</h3>
          <p className="text-gray-700">We specialize in Microsoft Azure but can also work with AWS or GCP based on client requirements.</p>
        </div>
        <div>
          <h3 className="font-semibold">Do you provide Azure DevOps consulting?</h3>
          <p className="text-gray-700">Yes, we design and implement Azure DevOps pipelines, boards, and practices for CI/CD and project management.</p>
        </div>
        <div>
          <h3 className="font-semibold">Can you migrate existing applications to the cloud?</h3>
          <p className="text-gray-700">Absolutely. We assess, plan, and execute cloud migrations to minimize downtime and risk.</p>
        </div>
        <div>
          <h3 className="font-semibold">Do you offer managed support after deployment?</h3>
          <p className="text-gray-700">Yes, we offer 24×7 monitoring and support plans to ensure your infrastructure stays healthy.</p>
        </div>
        <div>
          <h3 className="font-semibold">How do I get started?</h3>
          <p className="text-gray-700">Contact us for a free consultation. We’ll discuss your needs and propose a tailored solution.</p>
        </div>
      </div>
    </section>
  );
}
