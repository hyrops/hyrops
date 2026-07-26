// components/ServicesHero.tsx
export default function ServicesHero() {
  return (
    <section className="bg-blue-600 text-white py-24 px-6 text-center">
      <p className="uppercase tracking-wider mb-2 text-sm">OUR SERVICES</p>
      <h1 className="text-4xl md:text-5xl font-bold mb-4">Technology Solutions That Drive Business Growth</h1>
      <p className="max-w-2xl mx-auto mb-6">
        We help enterprises architect, build, and manage modern cloud and software systems that scale. 
        From infrastructure to applications, our expert team delivers end-to-end solutions tailored to your needs.
      </p>
      <div className="space-x-4">
        <a href="#services-grid" className="bg-white text-blue-600 font-semibold py-2 px-4 rounded-lg hover:bg-gray-100">Explore Services</a>
        <a href="#contact" className="bg-transparent border border-white font-semibold py-2 px-4 rounded-lg hover:bg-white hover:text-blue-600">Contact Us</a>
      </div>
    </section>
  );
}
