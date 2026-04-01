import Link from "next/link";
import { Plane, Ship, Truck, Warehouse, ShieldCheck, ChevronRight } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      title: "Air Freight",
      description: "Priority air transport solutions for time-sensitive cargo. We ensure your shipments reach their global destinations with speed and reliability.",
      icon: <Plane style={{ width: '32px', height: '32px' }} />,
      link: "/services/air-freight"
    },
    {
      title: "Ocean Freight",
      description: "Cost-effective sea transport for FCL and LCL shipments. We manage your maritime logistics across all major global trade lanes.",
      icon: <Ship style={{ width: '32px', height: '32px' }} />,
      link: "/services/ocean-freight"
    },
    {
      title: "Inland Transport",
      description: "Comprehensive road and rail solutions for door-to-door delivery. Flexible and efficient domestic and cross-border transport.",
      icon: <Truck style={{ width: '32px', height: '32px' }} />,
      link: "/services/inland-transport"
    },
    {
      title: "Warehousing & Distribution",
      description: "State-of-the-art storage and fulfillment centers. We optimize your inventory management and last-mile distribution.",
      icon: <Warehouse style={{ width: '32px', height: '32px' }} />,
      link: "/services/warehousing"
    },
    {
      title: "Customs Brokerage",
      description: "Expert navigation of complex international regulations. We ensure your cargo clears customs smoothly and compliantly.",
      icon: <ShieldCheck style={{ width: '32px', height: '32px' }} />,
      link: "/services/customs-brokerage"
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="relative bg-primary-900 py-32 text-white overflow-hidden">
        {/* Clinical Luxury Background Image */}
        <div 
          className="absolute inset-0 z-0 opacity-20 mix-blend-overlay"
          style={{ 
            backgroundImage: "url('/images/hero.png')", 
            backgroundSize: 'cover', 
            backgroundPosition: 'center',
          }}
        ></div>
        <div className="absolute inset-0 z-10 bg-hero-gradient-light"></div>
        <div className="container relative z-10 px-4">
          <div className="max-w-3xl animate-fade-in-up">
            <h1 className="text-5xl font-extrabold mb-6 text-white">Logistics Services</h1>
            <p className="text-xl text-gray-300 font-light leading-relaxed">
              From origin to destination, we provide a full spectrum of logistics services designed to simplify your supply chain and accelerate your business growth.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card p-8 hover:border-primary-500 transition-all">
                <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-6">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-primary-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <Link href={service.link} className="flex items-center gap-2 text-primary-600 font-bold hover:text-primary-800 transition-colors">
                  Service Details <ChevronRight style={{ width: '16px', height: '16px' }} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Service CTA */}
      <section className="section bg-gray-50 border-t">
        <div className="container px-4 text-center">
            <h2 className="text-3xl font-bold text-primary-900 mb-6">Unsure which service fits your needs?</h2>
            <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
              Our logistics experts are ready to design a custom end-to-end solution for your specific requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn btn-primary btn-lg px-8">
                Get a Quote
              </Link>
              <Link href="/solutions" className="btn btn-outline border-primary-600 text-primary-600 btn-lg px-8">
                View Solutions
              </Link>
            </div>
        </div>
      </section>
    </div>
  );
}
