import Link from 'next/link';

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative flex items-center bg-primary-900 text-white overflow-hidden min-h-[85vh]">
        {/* Real High-End Background Overlay */}
        <div 
          className="absolute inset-0 z-0 opacity-40 mix-blend-overlay"
          style={{ 
            backgroundImage: "url('/images/hero.png')", 
            backgroundSize: 'cover', 
            backgroundPosition: 'center',
          }}
        ></div>
        
        {/* Abstract Gradient Overlays for "Clinical Luxury" */}
        <div className="absolute inset-0 z-10 bg-hero-gradient pointer-events-none"></div>
        
        <div className="container relative z-50">
          <div className="max-w-3xl animate-fade-in-up">
            <span className="inline-block px-4 py-1.5 mb-8 text-xs font-bold uppercase tracking-[0.2em] text-accent border border-accent/30 rounded-full bg-accent/5 backdrop-blur-md">
              Global Excellence in Logistics
            </span>
            <h1 className="font-extrabold mb-8 text-white tracking-tight" style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', lineHeight: '1.1' }}>
              Mastering the <br/>
              <span className="text-accent underline decoration-accent/30 decoration-4 underline-offset-8">Global Supply</span> Chain
            </h1>
            <p className="text-xl text-primary-100/90 mb-12 font-light leading-relaxed max-w-2xl">
              We provide clinical precision in global transport and logistics. Navigating complexity with state-of-the-art infrastructure to keep your business moving forward.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link href="/contact" className="btn btn-accent btn-lg px-10 shadow-xl shadow-accent/20">
                Get a Quote
              </Link>
              <Link href="/services" className="btn btn-outline border-white/20 text-white hover:bg-white hover:text-primary-900 btn-lg px-10 backdrop-blur-sm">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
            <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Our Operations</span>
            <h2 className="text-primary-950 text-4xl md-text-5xl mb-6">Expert Logistics Services</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-8"></div>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              Comprehensive end-to-end solutions designed to optimize your supply chain from origin to destination with absolute precision.
            </p>
          </div>

          <div className="grid grid-3 gap-10">
            {/* Service Cards with Real Imagery */}
            <Link href="/services/air-freight" className="group card border-none shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden animate-fade-in-up delay-100 flex flex-col h-full ring-1 ring-black/5">
              <div className="h-64 relative overflow-hidden">
                <img src="/images/air-freight.png" alt="Air Freight" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-card-gradient opacity-60"></div>
                <div className="absolute bottom-4 left-6 flex items-center gap-2">
                  <div className="w-10 h-10 bg-accent text-primary-900 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                  </div>
                </div>
              </div>
              <div className="card-body p-8 bg-white flex-grow">
                <h3 className="text-2xl font-bold text-primary-950 mb-3 group-hover:text-accent transition-colors">Air Freight</h3>
                <p className="text-gray-600 mb-6 font-light leading-relaxed">
                  Fast, reliable air express and freight forwarder solutions worldwide with priority routing and real-time intelligence.
                </p>
                <div className="mt-auto flex items-center text-accent font-bold text-sm tracking-widest uppercase gap-2 group-hover:translate-x-2 transition-transform">
                  Explore Air <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                </div>
              </div>
            </Link>

            <Link href="/services/ocean-freight" className="group card border-none shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden animate-fade-in-up delay-200 flex flex-col h-full ring-1 ring-black/5">
              <div className="h-64 relative overflow-hidden">
                <img src="/images/ocean-freight.png" alt="Ocean Freight" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-card-gradient opacity-60"></div>
                <div className="absolute bottom-4 left-6 flex items-center gap-2">
                  <div className="w-10 h-10 bg-accent text-primary-900 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                  </div>
                </div>
              </div>
              <div className="card-body p-8 bg-white flex-grow">
                <h3 className="text-2xl font-bold text-primary-950 mb-3 group-hover:text-accent transition-colors">Ocean Freight</h3>
                <p className="text-gray-600 mb-6 font-light leading-relaxed">
                  Cost-effective sea transport solutions for FCL and LCL shipments across all major global trade lanes.
                </p>
                <div className="mt-auto flex items-center text-accent font-bold text-sm tracking-widest uppercase gap-2 group-hover:translate-x-2 transition-transform">
                  Explore Sea <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                </div>
              </div>
            </Link>

            <Link href="/services/inland-transport" className="group card border-none shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden animate-fade-in-up delay-300 flex flex-col h-full ring-1 ring-black/5">
              <div className="h-64 relative overflow-hidden">
                <img src="/images/inland-transport.png" alt="Inland Transport" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-card-gradient opacity-60"></div>
                <div className="absolute bottom-4 left-6 flex items-center gap-2">
                  <div className="w-10 h-10 bg-accent text-primary-900 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                  </div>
                </div>
              </div>
              <div className="card-body p-8 bg-white flex-grow">
                <h3 className="text-2xl font-bold text-primary-950 mb-3 group-hover:text-accent transition-colors">Inland Transport</h3>
                <p className="text-gray-600 mb-6 font-light leading-relaxed">
                  Comprehensive road, rail, and intermodal transport ensuring seamless and efficient door-to-door delivery.
                </p>
                <div className="mt-auto flex items-center text-accent font-bold text-sm tracking-widest uppercase gap-2 group-hover:translate-x-2 transition-transform">
                  Explore Land <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                </div>
              </div>
            </Link>
          </div>

          <div className="text-center mt-16 animate-fade-in delay-500">
            <Link href="/services" className="btn btn-outline border-primary-900 text-primary-950 btn-lg px-12 hover:bg-primary-950 hover:text-white">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Impact Section */}
      <section className="py-24 bg-primary-950 text-white relative overflow-hidden">
        <div 
          className="absolute inset-0 z-0 opacity-10 bg-fixed" 
          style={{ backgroundImage: "url('/images/hero.png')", backgroundSize: 'cover' }}
        ></div>
        <div className="container relative z-10">
          <div className="grid grid-4 gap-12 text-center divide-x divide-primary-800">
            <div className="px-4">
              <div className="text-6xl font-extrabold text-accent mb-3 tracking-tighter">120+</div>
              <div className="text-primary-200 text-xs font-bold uppercase tracking-[0.2em]">Countries Served</div>
            </div>
            <div className="px-4">
              <div className="text-6xl font-extrabold text-accent mb-3 tracking-tighter">500k</div>
              <div className="text-primary-200 text-xs font-bold uppercase tracking-[0.2em]">Shipments / Year</div>
            </div>
            <div className="px-4">
              <div className="text-6xl font-extrabold text-accent mb-3 tracking-tighter">50+</div>
              <div className="text-primary-200 text-xs font-bold uppercase tracking-[0.2em]">Global Hubs</div>
            </div>
            <div className="px-4">
              <div className="text-6xl font-extrabold text-accent mb-3 tracking-tighter">4.9/5</div>
              <div className="text-primary-200 text-xs font-bold uppercase tracking-[0.2em]">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with Background Image */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="relative rounded-3xl overflow-hidden bg-primary-900 shadow-2xl min-h-[500px] flex items-center">
            <div 
              className="absolute inset-0 z-0 opacity-40 mix-blend-overlay pointer-events-none" 
              style={{ backgroundImage: "url('/images/consultancy.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}
            ></div>
            <div className="relative z-10 p-10 md-p-20 max-w-2xl animate-fade-in-up">
              <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Unlock Growth</span>
              <h2 className="text-4xl font-extrabold text-white mb-8" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', lineHeight: '1.2' }}>Scale Your Business Globally</h2>
              <p className="text-xl text-primary-100/90 mb-10 font-light leading-relaxed">
                Consult with our global logistics specialists to design a resilient supply chain that drives growth and mitigates risk.
              </p>
              <div className="flex flex-wrap gap-5">
                <Link href="/contact" className="btn btn-accent btn-lg px-12 shadow-xl shadow-accent/20">Book a Consultant</Link>
                <Link href="/contact" className="btn btn-outline border-primary-200 text-primary-100 hover:bg-primary-100 hover:text-primary-950 btn-lg px-12 backdrop-blur-sm">Get Custom Quote</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
