import Link from "next/link";
import { Thermometer, ShieldCheck, Factory, Lightbulb, ShoppingBag, ChevronRight } from "lucide-react";

export default function IndustriesPage() {
  const industries = [
    {
      title: "Chemical & Industrial",
      description: "Managing hazardous materials and complex infrastructure with utmost precision and safety standards.",
      icon: <Factory style={{ width: '32px', height: '32px' }} />,
      tag: "COMPLIANCE"
    },
    {
      title: "Pharma & Life Sciences",
      description: "GDP-compliant temperature-monitored logistics for vaccines, medicines, and medical equipment.",
      icon: <Thermometer style={{ width: '32px', height: '32px' }} />,
      tag: "TEMPERATURE CONTROL"
    },
    {
      title: "Oil & Gas",
      description: "Specialized operations for project cargo, heavy-lift equipment, and energy supply chain.",
      icon: <ShieldCheck style={{ width: '32px', height: '32px' }} />,
      tag: "ENERGY"
    },
    {
      title: "Technology",
      description: "High-value logistics with advanced security systems and fast-to-market fulfillment options.",
      icon: <Lightbulb style={{ width: '32px', height: '32px' }} />,
      tag: "HIGH SECURITY"
    },
    {
      title: "FMCG & Retail",
      description: "Omnichannel fulfillment and distribution for high-volume consumer goods fast-paced industries.",
      icon: <ShoppingBag style={{ width: '32px', height: '32px' }} />,
      tag: "VELOCITY"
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
            backgroundImage: "url('/images/consultancy.png')", 
            backgroundSize: 'cover', 
            backgroundPosition: 'center',
          }}
        ></div>
        <div className="absolute inset-0 z-10 bg-hero-gradient-light"></div>
        <div className="container relative z-10 px-4">
          <div className="max-w-3xl animate-fade-in-up">
            <h1 className="text-5xl font-extrabold mb-6 text-white">Industries We Serve</h1>
            <p className="text-xl text-gray-300 font-light leading-relaxed">
              We understand that every sector has its unique challenges. That's why we build sector-specific expertise into our core operations across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="card p-8 hover:border-accent-400 group transition-all">
                <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-accent-500 group-hover:text-primary-900 transition-all">
                  {industry.icon}
                </div>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-primary-900">{industry.title}</h3>
                    <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">{industry.tag}</span>
                </div>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {industry.description}
                </p>
                <Link href="/contact" className="flex items-center gap-2 text-primary-700 font-bold hover:text-accent-600 transition-colors">
                  Discuss your industry needs <ChevronRight style={{ width: '16px', height: '16px' }} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry CTA */}
      <section className="section bg-primary-800 text-white relative overflow-hidden">
        <div className="container relative z-10 text-center py-8">
            <h2 className="text-3xl font-bold mb-6 text-white">Need a solution for your industry?</h2>
            <p className="text-lg text-primary-100 mb-10 max-w-2xl mx-auto">
              Our industry-specialized account managers are ready to discuss your specific requirements and build a scalable logistic plan.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn btn-accent btn-lg px-8">
                Consult an Expert
              </Link>
            </div>
        </div>
      </section>
    </div>
  );
}
