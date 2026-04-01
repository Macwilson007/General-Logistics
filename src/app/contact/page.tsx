import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Header Section */}
      <section className="bg-primary-900 py-24 text-white relative overflow-hidden">
        <div className="container relative z-10 px-4">
          <div className="max-w-3xl animate-fade-in-up">
            <h1 className="text-5xl font-extrabold mb-6 text-white">Contact Our Team</h1>
            <p className="text-xl text-gray-300 font-light leading-relaxed">
              Whether you need a custom quote, technical support, or have a general inquiry, our global logistics experts are ready to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section bg-white">
        <div className="container px-4">
           <div className="flex flex-col lg-flex-row gap-16">
              {/* Contact Info */}
              <div className="lg-w-1-3">
                 <h2 className="text-3xl font-bold text-primary-900 mb-8">Global Headquarters</h2>
                 <div className="flex flex-col gap-10">
                    <div className="flex gap-6 items-start">
                       <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 shrink-0">
                          <MapPin style={{ width: '24px', height: '24px' }} />
                       </div>
                       <div>
                          <h4 className="text-lg font-bold text-primary-900 mb-2">Office Address</h4>
                          <p className="text-gray-600 leading-relaxed">
                             123 Logistics Plaza, Global Trade District<br />
                             London, EC1A 1BB, United Kingdom
                          </p>
                       </div>
                    </div>

                    <div className="flex gap-6 items-start">
                       <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 shrink-0">
                          <Phone style={{ width: '24px', height: '24px' }} />
                       </div>
                       <div>
                          <h4 className="text-lg font-bold text-primary-900 mb-2">Phone Numbers</h4>
                          <p className="text-gray-600 leading-relaxed">
                             General: +44 20 7946 0123<br />
                             Support: +44 20 7946 0999
                          </p>
                       </div>
                    </div>

                    <div className="flex gap-6 items-start">
                       <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 shrink-0">
                          <Mail style={{ width: '24px', height: '24px' }} />
                       </div>
                       <div>
                          <h4 className="text-lg font-bold text-primary-900 mb-2">Email Address</h4>
                          <p className="text-gray-600 leading-relaxed">
                             info@generallogistics.com<br />
                             quotes@generallogistics.com
                          </p>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Contact Form */}
              <div className="lg-w-2-3 bg-gray-50 p-8 md-p-12 rounded-3xl border border-gray-100 shadow-xl">
                 <h2 className="text-3xl font-bold text-primary-900 mb-8">Send us a Message</h2>
                 <form className="grid grid-cols-1 md-grid-cols-2 gap-6">
                    <div className="form-group">
                       <label className="form-label">Full Name</label>
                       <input type="text" className="form-input" placeholder="John Doe" />
                    </div>
                    <div className="form-group">
                       <label className="form-label">Email Address</label>
                       <input type="email" className="form-input" placeholder="john@example.com" />
                    </div>
                    <div className="form-group">
                       <label className="form-label">Company Name</label>
                       <input type="text" className="form-input" placeholder="Acme Corp" />
                    </div>
                    <div className="form-group">
                       <label className="form-label">Service Interest</label>
                       <select className="form-select">
                          <option>Air Freight</option>
                          <option>Ocean Freight</option>
                          <option>Inland Transport</option>
                          <option>Supply Chain Solutions</option>
                          <option>Other</option>
                       </select>
                    </div>
                    <div className="form-group md:col-span-2" style={{ gridColumn: 'span 2' }}>
                       <label className="form-label">Your Message</label>
                       <textarea className="form-textarea" placeholder="How can we help you today?"></textarea>
                    </div>
                    <div className="md:col-span-2" style={{ gridColumn: 'span 2' }}>
                       <button type="submit" className="btn btn-primary btn-lg w-full py-4 flex items-center justify-center gap-2">
                          <Send style={{ width: '20px', height: '20px' }} /> Send Message
                       </button>
                    </div>
                 </form>
              </div>
           </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="h-96 w-full bg-gray-200 flex items-center justify-center border-t">
          <div className="text-center">
             <MapPin style={{ width: '48px', height: '48px' }} className="text-primary-400 mx-auto mb-4" />
             <h3 className="text-xl font-bold text-primary-900">Interactive Map Integration</h3>
             <p className="text-gray-500">Google Maps API placeholder</p>
          </div>
      </section>
    </div>
  );
}
