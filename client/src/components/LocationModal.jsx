import React, { useState } from 'react';
import { X, MapPin, Check, Search, PlusCircle, Sparkles, Navigation, ArrowRight, Loader2, AlertCircle } from 'lucide-react';

const MAJOR_CITIES = [
  'All',
  'Kolkata',
  'Bengaluru',
  'Chennai',
  'Ahmedabad',
  'Mumbai',
  'Delhi-NCR',
  'Hyderabad',
  'Pune'
];

export default function LocationModal({ isOpen, onClose, locations, selectedLocation, onSelectLocation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCityFilter, setActiveCityFilter] = useState('All');
  const [isGpsLoading, setIsGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState('');

  if (!isOpen) return null;

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGpsError('Geolocation is not supported by your browser.');
      return;
    }

    setIsGpsLoading(true);
    setGpsError('');

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch('/api/locations/detect-gps', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ latitude, longitude })
          });
          const data = await res.json();
          if (data.success) {
            onSelectLocation(data.data, false);
            localStorage.setItem('quickscan_location', JSON.stringify(data.data));
            onClose();
          }
        } catch {
          setGpsError('Could not resolve location. Please select manually.');
        } finally {
          setIsGpsLoading(false);
        }
      },
      (err) => {
        setIsGpsLoading(false);
        setGpsError('GPS permission denied. Please select from the list below.');
      },
      { timeout: 7000, enableHighAccuracy: true }
    );
  };

  // Filter locations by search query and city pill
  const filtered = locations.filter(loc => {
    const matchesSearch = 
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.pincode.includes(searchQuery) ||
      loc.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.state.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCity = activeCityFilter === 'All' || loc.city.toLowerCase() === activeCityFilter.toLowerCase();

    return matchesSearch && matchesCity;
  });

  // Check if search query is a 6-digit custom pincode not already matched exactly
  const isSixDigitPin = /^\d{6}$/.test(searchQuery.trim());
  const exactMatch = locations.find(l => l.pincode === searchQuery.trim());

  const handleSelectCustomPincode = async (pincode) => {
    try {
      const res = await fetch('/api/locations/resolve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pincodeOrId: pincode })
      });
      const data = await res.json();
      if (data.success) {
        onSelectLocation(data.data, true);
        onClose();
      }
    } catch {
      onSelectLocation({
        id: `pin-${pincode}`,
        name: `Pincode ${pincode}`,
        pincode,
        city: 'Delivery Hub',
        state: 'India'
      }, true);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[88vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div>
            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-purple-600" />
              Choose Delivery Neighborhood
            </h3>
            <p className="text-xs text-slate-500">
              Quick-commerce inventory and delivery speeds vary by dark-store zone.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search input & GPS action */}
        <div className="p-4 border-b border-slate-100 space-y-3">
          {/* Live GPS Auto-Detection Button */}
          <button
            onClick={handleUseCurrentLocation}
            disabled={isGpsLoading}
            className="w-full p-3 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:opacity-95 text-white font-bold text-xs sm:text-sm flex items-center justify-between shadow-md shadow-purple-600/20 transition-all group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                {isGpsLoading ? (
                  <Loader2 className="w-4 h-4 text-white animate-spin" />
                ) : (
                  <Navigation className="w-4 h-4 text-amber-300 animate-pulse group-hover:rotate-45 transition-transform" />
                )}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span>{isGpsLoading ? 'Detecting Live GPS Location...' : 'Use My Current Live Location'}</span>
                  <span className="px-1.5 py-0.2 bg-emerald-400 text-slate-950 text-[9px] font-black uppercase rounded">
                    GPS Auto
                  </span>
                </div>
                <div className="text-[10px] text-purple-200 font-normal">
                  Instantly finds nearest Blinkit, Zepto, Instamart dark store
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-purple-200 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {gpsError && (
            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>{gpsError}</span>
            </div>
          )}

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Kolkata (e.g. 700126, Newtown), Chennai, Bengaluru..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 text-sm font-medium"
              autoFocus
            />
          </div>

          {/* City filter pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            {MAJOR_CITIES.map((city) => (
              <button
                key={city}
                onClick={() => {
                  setActiveCityFilter(city);
                }}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all whitespace-nowrap flex-shrink-0 ${
                  activeCityFilter === city
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* List of locations */}
        <div className="p-4 overflow-y-auto space-y-2 flex-1 divide-y divide-slate-100">
          {/* If user types a 6-digit pincode that isn't an exact match, offer custom resolution */}
          {isSixDigitPin && !exactMatch && (
            <button
              onClick={() => handleSelectCustomPincode(searchQuery.trim())}
              className="w-full mb-3 p-3 rounded-2xl border-2 border-dashed border-purple-300 bg-purple-50/60 hover:bg-purple-100/80 flex items-center justify-between text-left transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center">
                  <PlusCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-purple-950 flex items-center gap-1.5">
                    <span>Deliver to Pincode {searchQuery.trim()}</span>
                    <span className="px-1.5 py-0.5 bg-purple-200 text-purple-800 text-[10px] rounded uppercase font-bold">Auto-Detect</span>
                  </div>
                  <div className="text-xs text-purple-700">
                    Click to load nearest dark stores for this 6-digit pincode
                  </div>
                </div>
              </div>
              <Sparkles className="w-4 h-4 text-purple-600 group-hover:scale-110 transition-transform" />
            </button>
          )}

          {filtered.map((loc) => {
            const isSelected = selectedLocation?.id === loc.id;
            return (
              <button
                key={loc.id}
                onClick={() => {
                  onSelectLocation(loc, true);
                  onClose();
                }}
                className={`w-full pt-2.5 first:pt-0 pb-2.5 px-3 rounded-2xl flex items-center justify-between text-left transition-all ${
                  isSelected
                    ? 'bg-purple-50 border border-purple-200 text-purple-900 shadow-sm'
                    : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold ${
                    isSelected ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {loc.city.slice(0, 3).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-slate-800 flex items-center gap-2">
                      <span>{loc.name}</span>
                      {loc.city === 'Kolkata' && (
                        <span className="px-1.5 py-0.2 text-[10px] font-bold bg-amber-100 text-amber-800 rounded">
                          New
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      Pincode: <span className="font-bold text-slate-800">{loc.pincode}</span> • {loc.city}, {loc.state}
                    </div>
                  </div>
                </div>
                {isSelected && (
                  <div className="w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                )}
              </button>
            );
          })}

          {filtered.length === 0 && !isSixDigitPin && (
            <div className="py-12 text-center text-slate-400 text-sm">
              <p>No matching locations found for "{searchQuery}".</p>
              <p className="text-xs text-slate-500 mt-1">
                Enter any 6-digit Indian pincode to deliver to your local dark store.
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Active coverage: 24+ dark store zones across India</span>
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 font-bold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
