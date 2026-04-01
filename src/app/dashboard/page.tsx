"use client";

import Link from "next/link";
import { Package, ChevronRight, MapPin, Calendar } from "lucide-react";

export default function UserDashboard() {
  const activeOrders = [
    {
      id: "GL-9X4M2P",
      status: "In Transit",
      origin: "Shanghai, China",
      destination: "Los Angeles, USA",
      service: "Ocean Freight",
      eta: "Oct 30, 2026",
      statusColor: "bg-blue-100 text-blue-800"
    },
    {
      id: "GL-K7R1L9",
      status: "Customs",
      origin: "Berlin, DE",
      destination: "New York, USA",
      service: "Air Freight",
      eta: "Oct 24, 2026",
      statusColor: "bg-purple-100 text-purple-800"
    }
  ];

  const pastOrders = [
    {
      id: "GL-3B8N5C",
      status: "Delivered",
      origin: "London, UK",
      destination: "Miami, USA",
      service: "Air Freight",
      deliveredOn: "Oct 15, 2026",
      statusColor: "bg-green-100 text-green-800"
    }
  ];

  return (
    <div className="min-h-[calc(100vh-var(--header-height))] bg-gray-50 py-12">
      <div className="container max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 animate-fade-in-up">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Shipments</h1>
            <p className="text-gray-600">Manage and track your global supply chain orders.</p>
          </div>
          <div className="flex gap-4">
            <Link href="/tracking" className="btn btn-outline bg-white px-6">
              Track Order
            </Link>
            <Link href="/contact" className="btn btn-primary px-6">
              Request New Quote
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 animate-fade-in-up delay-100">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
             <div className="p-4 bg-primary-50 text-primary-600 rounded-xl">
               <Package className="w-6 h-6" />
             </div>
             <div>
               <div className="text-2xl font-bold text-gray-900">2</div>
               <div className="text-sm text-gray-500 font-medium">Active Shipments</div>
             </div>
           </div>
           
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
             <div className="p-4 bg-green-50 text-green-600 rounded-xl">
               <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
             </div>
             <div>
               <div className="text-2xl font-bold text-gray-900">14</div>
               <div className="text-sm text-gray-500 font-medium">Delivered (YTD)</div>
             </div>
           </div>
           
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
             <div className="p-4 bg-amber-50 text-amber-600 rounded-xl">
               <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
             </div>
             <div>
               <div className="text-2xl font-bold text-gray-900">1</div>
               <div className="text-sm text-gray-500 font-medium">Action Required</div>
             </div>
           </div>
        </div>

        {/* Active Shipments */}
        <div className="mb-12 animate-fade-in-up delay-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Active Shipments
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeOrders.map(order => (
              <Link href={`/tracking?query=${order.id}`} key={order.id} className="block group">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-primary-300 hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="text-sm text-primary-500 font-semibold mb-1 uppercase tracking-wider">{order.service}</div>
                      <div className="text-xl font-bold text-gray-900 font-mono">{order.id}</div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${order.statusColor}`}>
                      {order.status}
                    </span>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-gray-900 flex justify-between">
                          <span>Origin</span>
                          <span>Destination</span>
                        </div>
                        <div className="text-sm text-gray-600 flex justify-between relative mt-1">
                          <span className="pr-4 bg-white relative z-10">{order.origin}</span>
                          <div className="absolute left-0 right-0 top-1/2 -ml-2 -mr-2 border-t border-dashed border-gray-300 z-0"></div>
                          <span className="pl-4 bg-white relative z-10 text-right">{order.destination}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <div className="text-sm">
                        <span className="text-gray-500">Est. Delivery: </span>
                        <span className="font-semibold text-gray-900">{order.eta}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Past Shipments */}
        <div className="animate-fade-in-up delay-300">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            Past Shipments
          </h2>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
                  <tr>
                    <th className="px-6 py-4">Tracking #</th>
                    <th className="px-6 py-4">Service</th>
                    <th className="px-6 py-4">Route</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {pastOrders.map(order => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-mono text-sm font-medium text-gray-900">{order.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.service}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.origin} → {order.destination}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${order.statusColor}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">{order.deliveredOn}</td>
                      <td className="px-6 py-4 text-right">
                        <Link href={`/tracking?query=${order.id}`} className="p-2 text-gray-400 hover:text-primary-600 inline-block">
                          <ChevronRight className="w-5 h-5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
