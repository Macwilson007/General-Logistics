import Link from "next/link";
import { ShoppingCart, Globe, TrendingUp, ShieldCheck, Box, Truck, Headset } from "lucide-react";

export default function EcommerceSolutionsPage() {
  const features = [
    {
      title: "Global Fulfillment Network",
      description: "Strategically located fulfillment centers worldwide to get your products closer to your customers.",
      icon: <Globe className="w-8 h-8 text-primary-500" />
    },
    {
      title: "Inventory Management",
      description: "Real-time visibility into your stock levels across all channels with predictive analytics.",
      icon: <Box className="w-8 h-8 text-primary-500" />
    },
    {
      title: "Omnichannel Integration",
      description: "Seamlessly connect with Shopify, Magento, Amazon, and other major marketplaces.",
      icon: <ShoppingCart className="w-8 h-8 text-primary-500" />
    },
    {
      title: "Fast & Reliable Shipping",
      description: "Optimized carrier selection for cost-effective next-day and 2-day delivery options.",
      icon: <Truck className="w-8 h-8 text-primary-500" />
    },
    {
      title: "Returns Management",
      description: "Streamlined reverse logistics to handle returns efficiently and keep customers happy.",
      icon: <TrendingUp className="w-8 h-8 text-primary-500" />
    },
    {
      title: "Dedicated Support",
      description: "24/7 account management and support to help you scale your eCommerce operations.",
      icon: <Headset className="w-8 h-8 text-primary-500" />
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[65vh] flex items-center bg-primary-900 text-white overflow-hidden">
        {/* Clinical Luxury Background Image */}
        <div 
          className="absolute inset-0 z-0 opacity-40 mix-blend-overlay"
          style={{ 
            backgroundImage: "url('/images/hero.png')", 
            backgroundSize: 'cover', 
            backgroundPosition: 'center',
          }}
        ></div>
        <div className="absolute inset-0 z-10 bg-hero-gradient-light"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl animate-fade-in-up">
            <span className="inline-block px-3 py-1 mb-6 text-sm font-semibold tracking-wider text-accent-500 bg-gray-900/50 border border-accent-500/30 rounded-full backdrop-blur-sm">
              SOLUTIONS
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              End-to-End eCommerce Logistics
            </h1>
            <p className="text-xl text-gray-300 mb-10 font-light leading-relaxed">
              Scale your online business globally with our integrated fulfillment, shipping, and returns management solutions.
            </p>
            <Link href="/contact" className="btn btn-accent btn-lg font-bold">
              Talk to an eCommerce Expert
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Designed for Modern Retailers</h2>
            <p className="text-lg text-gray-600">
              General Logistics provides a seamless extension to your eCommerce platform. We take the complexity out of inventory, picking, packing, and shipping so you can focus on growing your brand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="section bg-white border-t border-gray-100">
        <div className="container">
          <div className="bg-primary-900 rounded-3xl p-8 md-p-16 text-center text-white relative overflow-hidden shadow-2xl">
            {/* High-End Background Overlay */}
            <div 
              className="absolute inset-0 z-0 opacity-20 mix-blend-overlay"
              style={{ 
                backgroundImage: "url('/images/consultancy.png')", 
                backgroundSize: 'cover', 
                backgroundPosition: 'center',
              }}
            ></div>
            
            <div className="relative z-10 max-w-4xl mx-auto">
              <ShieldCheck className="w-16 h-16 text-accent-500 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Secure, Scalable, and Ready for Growth</h2>
              <p className="text-lg text-gray-300 mb-10">
                Whether you're shipping 1,000 or 1,000,000 orders a month, our infrastructure is built to handle peak seasons without breaking a sweat.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/login" className="btn btn-accent btn-lg px-8">
                  Create an Account
                </Link>
                <Link href="/contact" className="btn btn-outline border-white text-white hover:bg-white/10 btn-lg px-8">
                  Request Pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
