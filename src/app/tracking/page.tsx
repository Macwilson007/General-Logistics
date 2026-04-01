"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, MapPin, Calendar, Clock, AlertCircle, ArrowRight as LucideArrowRight } from "lucide-react";

function TrackingContent() {
  const searchParams = useSearchParams();
  const queryId = searchParams.get("query");
  const [trackingNumber, setTrackingNumber] = useState(queryId || "");
  const [isSearching, setIsSearching] = useState(false);
  const [trackedOrder, setTrackedOrder] = useState<any | null>(null);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (queryId) {
      setTrackingNumber(queryId);
      performTrack(queryId);
    }
  }, [queryId]);

  const performTrack = async (id: string) => {
    if (!id.trim()) {
      setError("Please enter a tracking number.");
      return;
    }

    setIsSearching(true);
    setError("");
    setTrackedOrder(null);

    // Simulate API call for demonstration
    setTimeout(() => {
      setIsSearching(false);
      const cleanId = id.toUpperCase();
      if (cleanId.startsWith("GL-")) {
        setTrackedOrder({
          id: cleanId,
          status: "in_transit",
          origin: "Shanghai, China",
          destination: "Los Angeles, USA",
          service: "Ocean Freight",
          estimatedDelivery: "Nov 5, 2026",
          events: [
            { date: "Oct 28, 2026", location: "Shanghai Port", description: "Departed Origin Port", status: "completed" },
            { date: "Oct 25, 2026", location: "Shanghai Warehouse", description: "Customs Cleared", status: "completed" },
            { date: "Oct 24, 2026", location: "Shanghai Facility", description: "Shipment Received", status: "completed" },
          ]
        });
      } else {
        setError("We couldn't find a shipment with that tracking number. Please verify and try again.");
      }
    }, 1200);
  };

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    performTrack(trackingNumber);
  };

  return (
    <div className="bg-gray-50 py-12 px-4" style={{ minHeight: 'calc(100vh - var(--header-height))' }}>
      <div className="container" style={{ maxWidth: '896px', margin: '0 auto' }}>
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl font-extrabold text-primary-900 mb-4 text-center">Track Your Shipment</h1>
          <p className="text-gray-600 text-lg text-center">
            Enter your General Logistics tracking number (starts with GL-) to get real-time visibility.
          </p>
        </div>

        <div className="bg-white p-6 md-p-16 rounded-2xl shadow-xl border border-gray-100 mb-10 animate-fade-in-up delay-100">
          <form onSubmit={handleTrack} className="flex flex-col md-flex-row gap-4">
            <div className="flex-1 relative">
              <div className="absolute flex items-center pointer-events-none text-gray-400 pl-4" style={{ top: 0, bottom: 0, left: 0 }}>
                <Search style={{ width: '20px', height: '20px' }} />
              </div>
              <input
                type="text"
                placeholder="e.g. GL-7X9B21M4"
                className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:ring-0 outline-none transition-colors uppercase font-mono"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())}
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="btn btn-primary btn-lg px-8 rounded-xl min-w-[160px] shadow-lg"
            >
              {isSearching ? <span className="animate-pulse">Locating...</span> : "Track Shipment"}
            </button>
          </form>
          {error && (
            <div className="mt-4 flex items-center gap-2 text-red-500 text-sm font-medium">
              <AlertCircle style={{ width: '16px', height: '16px' }} />
              <span>{error}</span>
            </div>
          )}
        </div>

        {trackedOrder && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-scale-in">
            <div className="bg-primary-900 text-white p-8 flex flex-col md-flex-row md-items-center justify-between gap-6">
              <div>
                <div className="text-primary-300 text-xs font-bold uppercase tracking-widest mb-1">Tracking Number</div>
                <div className="text-3xl font-extrabold font-mono tracking-tight text-white">{trackedOrder.id}</div>
              </div>
              <div className="flex flex-col items-center md:items-end">
                <div className="text-primary-300 text-xs font-bold uppercase tracking-widest mb-1">Current Status</div>
                <div className="inline-flex items-center gap-2 bg-accent text-primary-900 px-4 py-1.5 rounded-full font-bold text-sm">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary-900 animate-pulse"></div>
                  IN TRANSIT
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-6 mb-10 pb-10 border-b border-gray-100">
                <div className="flex bg-gray-50 p-5 rounded-2xl items-start gap-4" style={{ backgroundColor: 'rgb(249 250 251 / 80%)' }}>
                  <MapPin style={{ width: '24px', height: '24px' }} className="text-primary-500 mt-1" />
                  <div>
                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Origin</div>
                    <div className="font-bold text-gray-900">{trackedOrder.origin}</div>
                  </div>
                </div>
                
                <div className="flex bg-gray-50 p-5 rounded-2xl items-start gap-4" style={{ backgroundColor: 'rgb(249 250 251 / 80%)' }}>
                  <MapPin style={{ width: '24px', height: '24px' }} className="text-primary-500 mt-1" />
                  <div>
                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Destination</div>
                    <div className="font-bold text-gray-900">{trackedOrder.destination}</div>
                  </div>
                </div>

                <div className="flex bg-primary-50 p-5 rounded-2xl items-start gap-4 border border-primary-100" style={{ backgroundColor: 'rgb(230 242 250 / 50%)' }}>
                  <Calendar style={{ width: '24px', height: '24px' }} className="text-primary-600 mt-1" />
                  <div>
                    <div className="text-[10px] text-primary-400 font-bold uppercase tracking-widest mb-1">Est. Delivery</div>
                    <div className="font-bold text-primary-900">{trackedOrder.estimatedDelivery}</div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-primary-900 mb-8 flex items-center gap-3">
                  <Clock style={{ width: '24px', height: '24px' }} className="text-gray-400" />
                  Package Journey Tracking
                </h3>
                
                <div className="relative pl-10 border-l-2 ml-4 pb-4" style={{ borderColor: 'var(--color-primary-100)' }}>
                  <div className="relative mb-10">
                    <div className="absolute bg-white p-1 shadow-sm rounded-full" style={{ left: '-49px', top: '0' }}>
                      <div className="w-6 h-6 rounded-full border-4 bg-white flex items-center justify-center" style={{ borderColor: 'var(--color-accent-500)' }}>
                         <div className="w-1.5 h-1.5 bg-accent rounded-full animate-ping"></div>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-accent-600 mb-1 tracking-wider uppercase">LATEST UPDATE</div>
                      <div className="text-lg font-bold text-gray-900">In Transit to Destination Country</div>
                      <div className="text-sm text-gray-500 mt-1">International shipment is currently being transported across borders.</div>
                    </div>
                  </div>

                  {trackedOrder.events.map((event: any, idx: number) => (
                    <div key={idx} className="relative mb-10">
                      <div className="absolute bg-white p-1" style={{ left: '-45px', top: '0' }}>
                        <div className="w-4 h-4 rounded-full bg-primary-100"></div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-primary-600 mb-1 uppercase tracking-tighter">{event.date}</div>
                        <div className="font-bold text-gray-900">{event.description}</div>
                        <div className="text-sm text-gray-500 mt-1 flex items-center gap-1.5">
                          <MapPin style={{ width: '12px', height: '12px' }} className="text-gray-300" />
                          {event.location}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 flex justify-center border-t border-gray-100">
               <button className="text-primary-600 font-bold text-sm hover:text-primary-800 flex items-center gap-2">
                 Get Detailed Report <LucideArrowRight style={{ width: '16px', height: '16px' }} />
               </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackingPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center" style={{ height: '100vh' }}><div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div></div>}>
      <TrackingContent />
    </Suspense>
  );
}
