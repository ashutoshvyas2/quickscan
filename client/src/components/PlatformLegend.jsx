import React from 'react';
import { Clock, Zap } from 'lucide-react';

export default function PlatformLegend() {
  const platforms = [
    {
      name: 'Blinkit',
      border: 'border-amber-400/30 hover:border-amber-400/60',
      badgeBg: 'bg-amber-400 text-slate-950 shadow-sm shadow-amber-500/20',
      eta: '10–14 mins',
      perk: 'Free delivery above ₹249',
      sub: 'Handling fee ₹4'
    },
    {
      name: 'Zepto',
      border: 'border-purple-400/30 hover:border-purple-400/60',
      badgeBg: 'bg-purple-600 text-white shadow-sm shadow-purple-500/20',
      eta: '8–11 mins',
      perk: 'Free delivery above ₹199',
      sub: 'Zepto Pass available'
    },
    {
      name: 'Swiggy Instamart',
      border: 'border-orange-400/30 hover:border-orange-400/60',
      badgeBg: 'bg-orange-500 text-white shadow-sm shadow-orange-500/20',
      eta: '12–16 mins',
      perk: 'Free delivery above ₹299',
      sub: 'Swiggy One integration'
    },
    {
      name: 'BB Now',
      border: 'border-emerald-400/30 hover:border-emerald-400/60',
      badgeBg: 'bg-emerald-600 text-white shadow-sm shadow-emerald-500/20',
      eta: '15–25 mins',
      perk: 'Free delivery above ₹199',
      sub: 'Tata BigBasket network'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-left">
      {platforms.map((p) => (
        <div
          key={p.name}
          className={`p-3 rounded-2xl bg-white/10 backdrop-blur-md border ${p.border} transition-all hover:bg-white/15 hover:scale-[1.02] shadow-lg shadow-black/10`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className={`px-2.5 py-0.5 rounded-lg text-xs font-black ${p.badgeBg}`}>
              {p.name}
            </span>
            <div className="flex items-center gap-1 text-slate-200 text-xs font-bold">
              <Clock className="w-3 h-3 text-purple-300" />
              <span>{p.eta}</span>
            </div>
          </div>
          <div className="text-[11px] font-semibold text-slate-100">{p.perk}</div>
          <div className="text-[10px] text-slate-400 font-medium">{p.sub}</div>
        </div>
      ))}
    </div>
  );
}
