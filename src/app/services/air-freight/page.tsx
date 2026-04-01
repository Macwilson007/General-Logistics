import Link from "next/link";
import { Plane, Calendar, Shield, Globe, Clock, ChevronRight } from "lucide-react";

export default function AirFreightPage() {
  const features = [
    { title: "Express Logistics", description: "Priority handling and express air cargo options for critical deadlines.", icon: <Clock style={{ width: '24px', height: '24px' }} className="text-primary-600" /> },
    { title: "Charter Services", description: "Tailored air charter solutions for oversized, high-value, or bulk shipments.", icon: <Plane style={{ width: '24px', height: '24px' }} className="text-primary-600" /> },
    { title: "Temperature Controlled", description: "Specialized containers for pharaceutical and perishable air freight.", icon: <Shield style={{ width: '24px', height: '24px' }} className="text-primary-600" /> },
    { title: "Global Network", description: "Direct access to over 120 countries through strategic hub partnerships.", icon: <Globe style={{ width: '24px', height: '24px' }} className="text-primary-600" /> }
  ];

  return (
    <div className="bg-white">
      {/* Header Section */}
      <section className="relative bg-primary-900 py-40 text-white overflow-hidden">
        {/* Clinical Luxury Background Image */}
        <div 
          className="absolute inset-0 z-0 opacity-30 mix-blend-overlay"
          style={{ 
            backgroundImage: "url('/images/air-freight.png')", 
            backgroundSize: 'cover', 
            backgroundPosition: 'center',
          }}
        ></div>
        <div className="absolute inset-0 z-10 bg-hero-gradient-light"></div>
        <div className="container relative z-10 px-4">
          <div className="max-w-4xl animate-fade-in-up">
            <span className="inline-block px-3 py-1 mb-6 text-sm font-bold tracking-widest text-accent uppercase border border-accent-600/30 rounded-full bg-primary-100/10 backdrop-blur-sm">
               Global Reach
            </span>
            <h1 className="text-5xl md-text-6xl font-extrabold mb-6 text-white leading-tight">Air Freight Solutions</h1>
            <p className="text-xl text-primary-50 font-light max-w-3xl leading-relaxed">
              When time is your most critical asset, our air freight solutions provide the speed and reliability you need to maintain a global competitive edge.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="section bg-white border-b">
        <div className="container px-4">
           <div className="flex flex-col md-flex-row gap-16 mb-24">
              <div className="md-w-1-2">
                 <h2 className="text-3xl font-bold text-primary-900 mb-6">Unrivaled Air Logistics Excellence</h2>
                 <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                    As a premier air freight forwarder, we offer bespoke logistics strategies that bridge geographical gaps in record time. Our air solutions are designed for businesses that demand precision, security and speed.
                 </p>
                 <p className="text-gray-600 mb-10 leading-relaxed">
                    By leveraging our global network of tier-one airlines, we provide seamless door-to-door delivery with end-to-end visibility. From small express parcels to full-scale oversized charters, we have the capacity and expertise.
                 </p>
                 <div className="flex gap-4">
                    <Link href="/contact" className="btn btn-primary px-8">Get Service Quote</Link>
                    <Link href="/tracking" className="btn btn-outline border-primary-600 text-primary-600 px-8">Track Shipment</Link>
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

      {/* Booking CTA Section */}
      <section className="section bg-gray-50 pb-32">
        <div className="container px-4">
           <div className="bg-primary-800 rounded-3xl p-12 md-p-24 text-center text-white relative overflow-hidden shadow-2xl">
              {/* Graphic Backdrop */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 skew-x-12 -mr-32 -mt-32"></div>
              
              <div className="relative z-10">
                 <Calendar style={{ width: '64px', height: '64px' }} className="mx-auto mb-8 text-accent opacity-80" />
                 <h2 className="text-3xl md-text-4xl font-bold mb-6 text-white text-center">Ready to accelerate your supply chain?</h2>
                 <p className="text-xl text-primary-100 mb-12 max-w-xl mx-auto font-light leading-relaxed">
                    Our air freight specialists are ready to discuss your specific requirements and build a high-performance logistics plan.
                 </p>
                 <div className="flex flex-wrap justify-center gap-6">
                    <Link href="/contact" className="btn btn-accent btn-lg px-12 font-bold uppercase tracking-widest text-base shadow-xl">
                       Consult an Expert
                    </Link>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
