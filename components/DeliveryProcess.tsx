// components/DeliveryProcess.tsx
export default function DeliveryProcess() {
  return (
    <section className="py-16 px-6">
      <h2 className="text-3xl font-bold text-center mb-12">Our Delivery Process</h2>
      <div className="max-w-3xl mx-auto">
        <ol className="space-y-8">
          <li>
            <h3 className="text-xl font-semibold">1. Discovery</h3>
            <p className="text-gray-700">We analyze your requirements and goals to craft a tailored solution.</p>
          </li>
          <li>
            <h3 className="text-xl font-semibold">2. Planning</h3>
            <p className="text-gray-700">We design the architecture and project plan, aligning on milestones and timelines.</p>
          </li>
          <li>
            <h3 className="text-xl font-semibold">3. Development</h3>
            <p className="text-gray-700">Our engineers build, test, and integrate the solution using agile best practices.</p>
          </li>
          <li>
            <h3 className="text-xl font-semibold">4. Deployment</h3>
            <p className="text-gray-700">We deploy the solution to production, ensuring security and reliability.</p>
          </li>
          <li>
            <h3 className="text-xl font-semibold">5. Support</h3>
            <p className="text-gray-700">Post-launch, we provide monitoring and 24×7 support to keep your systems running smoothly.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
