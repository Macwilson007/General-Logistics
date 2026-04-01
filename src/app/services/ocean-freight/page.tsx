import Link from "next/link";
import { Ship, Anchor, Globe, Shield, Waves, ChevronRight } from "lucide-react";

export default function OceanFreightPage() {
  const features = [
    { title: "FCL - Full Container Load", description: "Dedicated sea containers for your exclusive cargo shipments, ensuring maximum security and speed.", icon: <Ship style={{ width: '24px', height: '24px' }} className="text-primary-600" /> },
    { title: "LCL - Less than Container Load", description: "Flexible and cost-effective sea transport solutions for smaller shipments through our shared container network.", icon: <Waves style={{ width: '24px', height: '24px' }} className="text-primary-600" /> },
    { title: "Project Cargo", description: "Expert handling of out-of-gauge (OOG) and breakbulk loads for large-scale engineering projects.", icon: <Anchor style={{ width: '24px', height: '24px' }} className="text-primary-600" /> },
    { title: "Global Gateways", description: "Strategic presence in all major deep-water ports across Europe, the Americas, and Asia-Pacific.", icon: <Globe style={{ width: '24px', height: '24px' }} className="text-primary-600" /> }
  ];

  return (
    <div className="bg-white">
      {/* Header Section */}
      <section className="relative bg-primary-900 py-40 text-white overflow-hidden">
        {/* Clinical Luxury Background Image */}
        <div 
          className="absolute inset-0 z-0 opacity-30 mix-blend-overlay"
          style={{ 
            backgroundImage: "url('/images/ocean-freight.png')", 
            backgroundSize: 'cover', 
            backgroundPosition: 'center',
          }}
        ></div>
        <div className="absolute inset-0 z-10 bg-hero-gradient-light"></div>
        <div className="container relative z-10 px-4">
          <div className="max-w-4xl animate-fade-in-up">
            <span className="inline-block px-3 py-1 mb-6 text-sm font-bold tracking-widest text-accent uppercase border border-accent-600/30 rounded-full bg-primary-100/10 backdrop-blur-sm">
               Seamless Maritime Logistics
            </span>
            <h1 className="text-5xl md-text-6xl font-extrabold mb-6 text-white leading-tight">Maritime & Ocean Freight Solutions</h1>
            <p className="text-xl text-primary-50 font-light max-w-3xl leading-relaxed">
              We provide cost-effective and reliable sea transport solutions, connecting your business to all major trade lanes across the world.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section bg-white border-b">
        <div className="container px-4">
           <div className="flex flex-col md-flex-row gap-16 mb-24">
              <div className="md-w-1-2">
                 <h2 className="text-3xl font-bold text-primary-900 mb-6">Global Ocean Logistics Excellence</h2>
                 <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                    Our ocean freight solutions offer an optimized balance between speed and cost, ensuring that your long-distance shipments are managed with maximum efficiency and safety.
                 </p>
                 <p className="text-gray-600 mb-10 leading-relaxed">
                    With deep-rooted partnerships in global shipping alliances, we offer guaranteed space and competitive transit times. Our expertise covers everything from standard FCL shipments to complex roll-on/roll-off (RoRo) projects.
                 </p>
                 <div className="flex gap-4">
                    <Link href="/contact" className="btn btn-primary px-8">Service Quote</Link>
                    <Link href="/services" className="btn btn-outline border-primary-600 text-primary-600 px-8">All Services</Link>
                 </div>
              </div>
              <div className="md-w-1-2 grid grid-cols-1 md-grid-cols-2 gap-6">
                 {features.map((f, i) => (
                    <div key={i} className="p-6 bg-primary-50 rounded-2xl border border-primary-100 hover:shadow-lg transition-all group">
                       <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4 group-hover:bg-primary-600 group-hover:text-white transition-all">
                          {f.icon}
                       </div>
                       <h4 className="text-lg font-bold text-primary-900 mb-2">{f.title}</h4>
                       <p className="text-sm text-gray-500 leading-relaxed">{f.description}</p>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </section>

      {/* Banner / CTA */}
      <section className="section bg-primary-900 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-800 skew-y-6 translate-y-48 z-0 opacity-50"></div>
        <div className="container px-4 relative z-10 text-center">
            <h2 className="text-white text-3xl font-bold mb-8">Ready to move across borders?</h2>
            <p className="text-lg text-primary-100 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Our maritime specialists are ready to build a high-performance logistics strategy for your global ocean shipments.
            </p>
            <Link href="/contact" className="btn btn-accent btn-lg px-12 font-extrabold uppercase tracking-widest text-base shadow-2xl">
              Consult an Expert
            </Link>
        </div>
      </section>
    </div>
  );
}
