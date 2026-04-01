"use client";

import { useState, useEffect } from "react";
import { Search, Filter, MoreVertical, Edit, Trash2, Eye } from "lucide-react";

export default function AdminOrdersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock data for now since DB connection is pending environment setup
  const mockOrders = [
    { id: "GL-9X4M2P", client: "TechCorp Inc.", service: "Air Freight", status: "in_transit", date: "2026-10-24", cost: 1240.50 },
    { id: "GL-K7R1L9", client: "Global Foods", service: "Ocean Freight", status: "delivered", date: "2026-10-22", cost: 3500.00 },
    { id: "GL-3B8N5C", client: "AutoParts Ltd", service: "Inland Transport", status: "pending", date: "2026-10-26", cost: 850.00 },
    { id: "GL-M2N5Y7", client: "BioMed Co.", service: "Air Freight", status: "customs", date: "2026-10-25", cost: 2100.25 },
    { id: "GL-P9L1Q0", client: "Retail Experts", service: "eCommerce", status: "out_for_delivery", date: "2026-10-27", cost: 450.75 },
  ];

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => {
      setOrders(mockOrders);
      setLoading(loading => !loading);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'in_transit': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-amber-100 text-amber-800';
      case 'customs': return 'bg-purple-100 text-purple-800';
      case 'out_for_delivery': return 'bg-indigo-100 text-indigo-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredOrders = orders.filter(order => 
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
          <p className="text-gray-500 mt-1">View and manage all customer shipments.</p>
        </div>
        <button className="btn btn-primary px-5 py-2.5 text-sm font-semibold shadow-sm">
          Create New Shipment
        </button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="Search by ID or Client..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn btn-outline border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center gap-2 px-4 py-2">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">
            <div className="inline-block w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-gray-500">Loading orders...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Tracking #</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Client</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Service</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Cost</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/80 transition-colors group">
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm font-bold text-primary-700">{order.id}</span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{order.client}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.service}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{order.date}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">${order.cost.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(order.status)}`}>
                        {order.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="View Details">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors" title="Edit Order">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Order">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="group-hover:hidden">
                         <MoreVertical className="w-4 h-4 text-gray-400 ml-auto" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredOrders.length === 0 && (
              <div className="py-20 text-center">
                <div className="text-gray-400 mb-4 inline-block p-4 bg-gray-50 rounded-full">
                  <Search className="w-12 h-12" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">No orders found</h3>
                <p className="text-gray-500">Try adjusting your search criteria.</p>
              </div>
            )}
          </div>
        )}
        
        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/30">
          <p className="text-sm text-gray-500">
            Showing <span className="font-medium">{filteredOrders.length}</span> of <span className="font-medium">{orders.length}</span> results
          </p>
          <div className="flex gap-2">
            <button disabled className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-400 font-medium disabled:opacity-50">Previous</button>
            <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white hover:bg-gray-50 font-medium transition-colors">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
