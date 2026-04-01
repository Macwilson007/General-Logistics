"use client";

import Link from "next/link";
import { 
  BarChart3, 
  Settings, 
  HardHat, 
  ShoppingCart, 
  Thermometer, 
  ChevronRight, 
  Box,
  Truck,
  Shield
} from "lucide-react";

export default function SolutionsPage() {
  const solutions = [
    {
      title: "Supply Chain Solutions",
      slug: "supply-chain",
      description: "Integrated logistics strategies to transform your operations with full visibility and control.",
      icon: <BarChart3 style={{ width: '32px', height: '32px' }} className="text-primary-600" />,
      tag: "OPTIMIZATION"
    },
    {
      title: "Project Solutions",
      slug: "project",
      description: "Specialized logistics for heavy-lift, oversized, and ultra-complex engineering projects.",
      icon: <HardHat style={{ width: '32px', height: '32px' }} className="text-primary-600" />,
      tag: "SPECIALIZED"
    },
    {
      title: "eCommerce Solutions",
      slug: "ecommerce",
      description: "Scalable global fulfillment from warehousing to doorstep delivery for online brands.",
      icon: <ShoppingCart style={{ width: '32px', height: '32px' }} className="text-primary-600" />,
      tag: "RETAIL"
    },
    {
      title: "Cold Chain Solutions",
      slug: "cold-chain",
      description: "Temperature-monitored transport for pharmaceutical, chemical, and perishables.",
      icon: <Thermometer style={{ width: '32px', height: '32px' }} className="text-primary-600" />,
      tag: "PHARMA"
    },
    {
        title: "Sustainability Solutions",
        slug: "sustainability",
        description: "Carbon auditing and green transport options to reduce your environmental footprint.",
        icon: <Settings style={{ width: '32px', height: '32px' }} className="text-primary-600" />,
        tag: "GREEN"
    }
  ];

  return (
    <div className="bg-white">
      <section className="bg-primary-900 py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full bg-primary-800 opacity-50" style={{ width: '33%', transform: 'skewX(12deg) translateX(50%)' }}></div>
        <div className="container relative z-10 px-4">
          <div className="max-w-3xl animate-fade-in-up">
            <h1 className="text-4xl md-text-5xl font-extrabold mb-6 text-white">Logistics Solutions</h1>
            <p className="text-xl text-gray-300 font-light max-w-2xl">
              We design and execute custom-built strategies that move beyond standard freight — solving your most complex supply chain challenges globally.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-gray-50">
        <div className="container px-4">
          <div className="grid grid-3 gap-8">
            {solutions.map((solution) => (
              <Link 
                href={`/solutions/${solution.slug}`} 
                key={solution.slug}
                className="group bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all"
                style={{ transitionDuration: '300ms' }}
              >
                <div className="flex flex-col h-full">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="p-4 bg-primary-50 rounded-2xl text-primary-600 transition-all" style={{ transitionDuration: '300ms' }}>
                      {solution.icon}
                    </div>
                    <span className="text-xs font-bold tracking-widest text-gray-400 group-hover:text-primary-500 transition-colors uppercase" style={{ fontSize: '10px' }}>
                      {solution.tag}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-700 transition-colors">
                    {solution.title}
                  </h2>
                  <p className="text-gray-600 mb-8 flex-1 leading-relaxed">
                    {solution.description}
                  </p>
                  
                  <div className="flex items-center gap-2 text-sm font-bold text-primary-600">
                    Explore Solution <ChevronRight style={{ width: '16px', height: '16px' }} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-gray-100 pb-32">
        <div className="container px-4">
          <div className="bg-primary-600 rounded-3xl p-10 md-p-20 text-white flex flex-col lg-flex-row gap-12 items-center relative overflow-hidden shadow-2xl">
            {/* Visual Elements */}
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full" style={{ filter: 'blur(100px)', marginRight: '-80px', marginBottom: '-80px' }}></div>
            
            <div className="lg-w-2-3 relative z-10">
              <h2 className="text-3xl md-text-4xl font-bold mb-6 text-white">Need a custom logistics audit?</h2>
              <p className="text-lg text-primary-100 mb-10 max-w-xl font-light">
                Our consultancy team is ready to analyze your current supply chain, identify bottlenecks, and build a scalable solution for your next phase of growth.
              </p>
              <Link href="/contact" className="btn btn-accent btn-lg px-8 py-4 font-bold rounded-xl shadow-xl">
                Book a Solution Audit
              </Link>
            </div>
            
            <div className="lg-w-1-3 grid grid-cols-2 gap-4 relative z-10 w-full lg-w-auto">
               <div className="p-6 rounded-2xl border text-center" style={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', borderColor: 'rgba(255,255,255,0.2)' }}>
                  <Box style={{ width: '32px', height: '32px' }} className="text-white mx-auto mb-3 opacity-80" />
                  <div className="text-2xl font-bold">15%</div>
                  <div className="text-xs text-primary-100 mt-1 uppercase tracking-wider">Avg Cost Saved</div>
               </div>
               <div className="p-6 rounded-2xl border text-center" style={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', borderColor: 'rgba(255,255,255,0.2)' }}>
                  <Shield style={{ width: '32px', height: '32px' }} className="text-white mx-auto mb-3 opacity-80" />
                  <div className="text-2xl font-bold">99.9%</div>
                  <div className="text-xs text-primary-100 mt-1 uppercase tracking-wider">SLA Met</div>
               </div>
               <div className="p-6 rounded-2xl border flex items-center gap-4" style={{ gridColumn: 'span 2', backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', borderColor: 'rgba(255,255,255,0.2)' }}>
                  <Truck style={{ width: '32px', height: '32px' }} className="text-white opacity-80" />
                  <div>
                    <div className="text-lg font-bold">Global Ready</div>
                    <div className="text-xs text-primary-100 uppercase tracking-widest">Door-to-Door Network</div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
