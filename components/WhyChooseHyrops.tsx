// components/WhyChooseHyrops.tsx
export default function WhyChooseHyrops() {
  return (
    <section className="py-16 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">Why Choose Hyrops IT Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-blue-600 text-3xl mb-2">🎯</div>
          <h3 className="text-xl font-semibold mb-2">Experienced Engineers</h3>
          <p className="text-gray-700">Our team has years of cloud and software expertise delivering enterprise projects.</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-red-600 text-3xl mb-2">🛡️</div>
          <h3 className="text-xl font-semibold mb-2">Security First</h3>
          <p className="text-gray-700">We design systems with a focus on security and compliance from day one.</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-green-600 text-3xl mb-2">🔄</div>
          <h3 className="text-xl font-semibold mb-2">Modern DevOps</h3>
          <p className="text-gray-700">We embrace DevOps best practices to streamline delivery and feedback.</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-orange-600 text-3xl mb-2">📞</div>
          <h3 className="text-xl font-semibold mb-2">24×7 Support</h3>
          <p className="text-gray-700">Our support team is available around the clock to keep your operations running smoothly.</p>
        </div>
      </div>
    </section>
  );
}
