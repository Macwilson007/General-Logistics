import { Package, TrendingUp, Users, AlertTriangle, FileText } from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">Welcome back, Admin. Here is your system status.</p>
        </div>
        <button className="btn btn-primary px-4 py-2 text-sm shadow-sm hover:shadow-md">
          Generate Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Total Active Orders</h3>
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">1,248</div>
          <div className="mt-2 text-sm text-green-600 flex items-center gap-1 font-medium">
            <TrendingUp className="w-4 h-4" />
            <span>+12.5% from last week</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Pending Approvals</h3>
            <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">24</div>
          <div className="mt-2 text-sm text-amber-600 flex items-center gap-1 font-medium">
            Requires attention soon
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Registered Users</h3>
            <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">8,591</div>
          <div className="mt-2 text-sm text-green-600 flex items-center gap-1 font-medium">
            <TrendingUp className="w-4 h-4" />
            <span>+42 new this week</span>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Revenue (MTD)</h3>
            <div className="p-2 bg-green-50 rounded-lg text-green-600">
              <span className="font-bold pb-1">$</span>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">$142.5K</div>
          <div className="mt-2 text-sm text-gray-500 font-medium tracking-wide text-xs uppercase">
            On Target for month
          </div>
        </div>
      </div>

      {/* Main Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Recent Shipments</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="text-xs text-gray-500 uppercase bg-gray-50">
                <tr>
                  <th className="px-4 py-3 font-semibold rounded-l-lg">Tracking #</th>
                  <th className="px-4 py-3 font-semibold">Client</th>
                  <th className="px-4 py-3 font-semibold">Service</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold rounded-r-lg">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4 text-sm font-medium text-primary-600">GL-9X4M2P</td>
                  <td className="px-4 py-4 text-sm text-gray-900">TechCorp Inc.</td>
                  <td className="px-4 py-4 text-sm text-gray-600">Air Freight</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      In Transit
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500">Oct 24, 2026</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4 text-sm font-medium text-primary-600">GL-K7R1L9</td>
                  <td className="px-4 py-4 text-sm text-gray-900">Global Foods</td>
                  <td className="px-4 py-4 text-sm text-gray-600">Ocean Freight</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Delivered
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500">Oct 22, 2026</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4 text-sm font-medium text-primary-600">GL-3B8N5C</td>
                  <td className="px-4 py-4 text-sm text-gray-900">AutoParts Ltd</td>
                  <td className="px-4 py-4 text-sm text-gray-600">Inland Transport</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                      Pending
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500">Oct 26, 2026</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Content Updates Needed</h2>
          
          <ul className="space-y-4">
             <li className="flex items-start gap-4">
               <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-red-600">
                 <AlertTriangle className="w-4 h-4" />
               </div>
               <div>
                 <p className="text-sm font-semibold text-gray-900 leading-tight">Holiday Schedule Notice</p>
                 <p className="text-xs text-gray-500 mt-1">Homepage banner needs updating for upcoming winter holidays.</p>
               </div>
             </li>
             <li className="flex items-start gap-4">
               <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-blue-600">
                 <FileText className="w-4 h-4" />
               </div>
               <div>
                 <p className="text-sm font-semibold text-gray-900 leading-tight">New Case Study Draft</p>
                 <p className="text-xs text-gray-500 mt-1">Review the &quot;TechCorp Supply Chain&quot; draft before publishing.</p>
               </div>
             </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
