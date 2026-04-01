"use client";

import { useState, useEffect } from "react";
import { Edit2, Layout, Save, Globe, Info, Package, PlusCircle, CheckCircle } from "lucide-react";

export default function AdminContentPage() {
  const [activeTab, setActiveTab] = useState("sections");
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState<any>({
    hero: { title: "Global Transport & Logistics Solutions", subtitle: "Leading company in transport and logistics with global coverage. We navigate complexity to keep your business moving forward.", cta_text: "Get a Quote" },
    about: { title: "About General Logistics", description: "With decades of experience in global logistics, we connect businesses to markets worldwide through innovative transport and supply chain solutions." },
    stats: { countries: "120+", shipments: "500K+", experience: "35 Years" }
  });

  useEffect(() => {
    // Simulate API fetch delay
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleSave = (section: string) => {
    alert(`Successfully saved updates to the ${section.toUpperCase()} section.`);
  };

  return (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-gray-100 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Content Manager</h1>
          <p className="text-gray-500 mt-1">Manage static text, banners, and service catalog.</p>
        </div>
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100 self-start">
          <button 
            onClick={() => setActiveTab("sections")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'sections' ? 'bg-primary-600 text-white shadow-md shadow-primary-200' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Page Sections
          </button>
          <button 
            onClick={() => setActiveTab("services")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'services' ? 'bg-primary-600 text-white shadow-md shadow-primary-200' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Services Catalog
          </button>
        </div>
      </div>

      {activeTab === "sections" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Hero Section Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-100 text-primary-600 rounded-lg">
                  <Layout className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-gray-900">Hero Section</h2>
              </div>
              <span className="flex items-center gap-1.5 text-xs font-bold text-green-600 uppercase tracking-wider">
                <CheckCircle className="w-3.5 h-3.5" /> Published
              </span>
            </div>
            <div className="p-6 space-y-6">
              <div className="form-group">
                <label className="form-label text-xs uppercase text-gray-400 tracking-wider">Headline</label>
                <input 
                  type="text" 
                  className="form-input text-lg font-bold" 
                  value={content.hero.title}
                  onChange={(e) => setContent({...content, hero: {...content.hero, title: e.target.value}})}
                />
              </div>
              <div className="form-group">
                <label className="form-label text-xs uppercase text-gray-400 tracking-wider">Subtitle / Description</label>
                <textarea 
                  className="form-textarea text-sm" 
                  rows={4}
                  value={content.hero.subtitle}
                  onChange={(e) => setContent({...content, hero: {...content.hero, subtitle: e.target.value}})}
                ></textarea>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button className="btn btn-outline border-gray-200 text-gray-600 px-4 py-2 text-sm">Discard</button>
                <button onClick={() => handleSave('hero')} className="btn btn-primary px-6 py-2 text-sm flex items-center gap-2">
                  <Save className="w-4 h-4" /> Save Hero Changes
                </button>
              </div>
            </div>
          </div>

          {/* About Section Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 bg-gray-50 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                  <Info className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-gray-900">About Us / Mission</h2>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="form-group">
                <label className="form-label text-xs uppercase text-gray-400 tracking-wider">Section Title</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={content.about.title}
                  onChange={(e) => setContent({...content, about: {...content.about, title: e.target.value}})}
                />
              </div>
              <div className="form-group">
                <label className="form-label text-xs uppercase text-gray-400 tracking-wider">Description</label>
                <textarea 
                  className="form-textarea text-sm" 
                  rows={6}
                  value={content.about.description}
                  onChange={(e) => setContent({...content, about: {...content.about, description: e.target.value}})}
                ></textarea>
              </div>
              <div className="flex justify-end pt-4">
                <button onClick={() => handleSave('about')} className="btn btn-primary px-6 py-2 text-sm flex items-center gap-2">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
            </div>
          </div>

          {/* Global Reach Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 bg-gray-50 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                  <Globe className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-gray-900">Global Coverage Stats</h2>
              </div>
            </div>
            <div className="p-6 grid grid-cols-2 gap-6">
              <div className="form-group">
                <label className="form-label text-xs">Countries</label>
                <input type="text" className="form-input" value={content.stats.countries} readOnly />
              </div>
              <div className="form-group">
                <label className="form-label text-xs">Annual Shipments</label>
                <input type="text" className="form-input" value={content.stats.shipments} readOnly />
              </div>
              <div className="col-span-2 flex justify-end gap-3 border-t border-gray-100 pt-6 mt-4">
                 <button className="btn btn-outline border-gray-200 text-gray-600 px-4 py-2 text-sm">Reset</button>
                 <button onClick={() => handleSave('stats')} className="btn btn-primary px-6 py-2 text-sm">Save Stats</button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="w-20 h-20 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-6 border border-dashed border-gray-200">
              <Package className="w-10 h-10" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Service Catalog Configuration</h2>
            <p className="text-gray-500 max-w-md mx-auto mb-8">
              Update service descriptions, icons, and categories shown on the services landing page and main solution cards.
            </p>
            <button className="btn btn-primary px-8 py-3 flex items-center gap-3 mx-auto shadow-lg shadow-primary-200">
              <PlusCircle className="w-5 h-5" />
              Add New Service Offering
            </button>
        </div>
      )}
    </div>
  );
}
