import Link from "next/link";
import { Globe, Users, Target, ShieldCheck, Heart, Award } from "lucide-react";

export default function AboutPage() {
  const values = [
    { title: "Global Excellence", description: "Seamless operations across borders with consistent standards.", icon: <Globe style={{ width: '24px', height: '24px' }} /> },
    { title: "Integrity", description: "Transparent business and long-term partnership values.", icon: <ShieldCheck style={{ width: '24px', height: '24px' }} /> },
    { title: "Innovation", description: "Smart logistics driven by cutting-edge technology.", icon: <Target style={{ width: '24px', height: '24px' }} /> },
    { title: "Passion", description: "Our people are the energy behind every shipment.", icon: <Heart style={{ width: '24px', height: '24px' }} /> }
  ];

  return (
    <div className="bg-white">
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
            <h1 className="text-5xl font-extrabold mb-6 text-white">Our Vision and Values</h1>
            <p className="text-xl text-gray-300 font-light leading-relaxed">
              We are moving the world forward through innovative, sustainable and customer-centric logistics solutions for businesses of all sizes.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section bg-white">
        <div className="container px-4">
          <div className="flex flex-col md-flex-row items-center gap-16">
            <div className="md-w-1-2">
                <h2 className="text-3xl font-bold text-primary-900 mb-6">Our Journey</h2>
                <div className="bg-primary-50 p-8 rounded-2xl border-l-[6px] border-primary-600 mb-8">
                  <p className="text-lg text-primary-800 font-medium mb-4 italic">"We don't just ship products; we bridge markets and build opportunities."</p>
                  <p className="text-sm font-bold text-primary-600 uppercase tracking-widest text-right">— CEO, General Logistics</p>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                    Founded over 35 years ago with a single mission — to simplify the complex world of international shipping. Today, we stand as a global powerhouse with representation in over 120 countries.
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                    Our relentless pursuit of excellence and localized knowledge allows us to design bespoke logistics strategies that keep your company's promises.
                </p>
                <div className="flex gap-4">
                    <Link href="/contact" className="btn btn-primary px-8">Contact Us</Link>
                    <Link href="/solutions" className="btn btn-outline border-primary-600 text-primary-600 px-8">Our Solutions</Link>
                </div>
            </div>
            <div className="md-w-1-2 relative">
                <div className="aspect-[4/5] bg-primary-100 rounded-3xl overflow-hidden shadow-2xl relative">
                   <div className="absolute inset-0 flex items-center justify-center text-primary-50 text-9xl opacity-20 font-extrabold select-none">
                      GL
                   </div>
                </div>
                <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 animate-fade-in delay-300">
                    <div className="p-3 bg-primary-600 rounded-xl text-white">
                       <Award style={{ width: '40px', height: '40px' }} />
                    </div>
                    <div>
                        <div className="text-2xl font-extrabold text-primary-900">35+</div>
                        <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">Industry Years</div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section bg-gray-50 border-y">
        <div className="container px-4 text-center">
            <h2 className="text-3xl font-bold text-primary-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-500 mb-16 max-w-2xl mx-auto">The foundation of everything we do, every shipment we manage, and every partnership we build.</p>
            <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-4 gap-8">
               {values.map((v, i) => (
                 <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
                    <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 mx-auto mb-6 group-hover:bg-primary-600 group-hover:text-white transition-all">
                       {v.icon}
                    </div>
                    <h3 className="text-xl font-bold text-primary-900 mb-4">{v.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{v.description}</p>
                 </div>
               ))}
            </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="section bg-white text-center pb-32">
        <div className="container px-4">
            <Users style={{ width: '64px', height: '64px' }} className="text-primary-600 opacity-20 mx-auto mb-8" />
            <h2 className="text-3xl font-bold text-primary-900 mb-6">Want to join the team?</h2>
            <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
              Our culture is built on passion, development, and a shared goal of moving the world forward. Check our latest career opportunities.
            </p>
            <Link href="/careers" className="btn btn-outline border-primary-700 text-primary-700 hover:bg-primary-700 btn-lg px-10">
              View Global Careers
            </Link>
        </div>
      </section>
    </div>
  );
}
