import React from 'react';
import { MapPin, ShoppingBag, Zap, ChevronDown, Loader2 } from 'lucide-react';

export default function Navbar({ currentLocation, onOpenLocationModal, onOpenBasketModal, basketCount, isDetectingGps }) {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-amber-500 flex items-center justify-center shadow-md shadow-purple-500/20 text-white">
              <Zap className="w-6 h-6 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-purple-700 via-indigo-700 to-amber-600 bg-clip-text text-transparent">
                  QuickScan
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-700 rounded-md">
                  Live
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 hidden sm:block">
                Price Scanner for Blinkit, Zepto, Instamart & BB Now
              </p>
            </div>
          </div>

          {/* Center Location Selector */}
          <button
            onClick={onOpenLocationModal}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 transition-colors border border-slate-200 text-left group"
          >
            <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center flex-shrink-0">
              {isDetectingGps ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-600" />
              ) : (
                <MapPin className="w-3.5 h-3.5" />
              )}
            </div>
            <div className="max-w-[140px] sm:max-w-[220px] truncate">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] text-slate-500 font-medium">Delivering to</span>
                {isDetectingGps ? (
                  <span className="px-1 py-0.2 bg-amber-100 text-amber-800 text-[9px] font-extrabold uppercase rounded flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                    Detecting
                  </span>
                ) : currentLocation?.isGps ? (
                  <span className="px-1 py-0.2 bg-emerald-100 text-emerald-800 text-[9px] font-extrabold uppercase rounded flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    GPS
                  </span>
                ) : null}
              </div>
              <div className="text-xs font-semibold text-slate-800 truncate">
                {isDetectingGps
                  ? 'Locating via GPS...'
                  : currentLocation
                  ? `${currentLocation.name} (${currentLocation.pincode})`
                  : 'Select Location'}
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
          </button>

          {/* Right Action: Smart Basket Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenBasketModal}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all shadow-sm ${
                basketCount > 0
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-purple-500/25 hover:opacity-95 animate-pulse-subtle'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Smart Basket</span>
              {basketCount > 0 && (
                <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold bg-amber-400 text-slate-900 rounded-full">
                  {basketCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
