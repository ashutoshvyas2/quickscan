import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  X, 
  MapPin, 
  Clock, 
  Bike, 
  ShoppingBag, 
  Phone, 
  ShieldCheck, 
  Trophy,
  ArrowRight
} from 'lucide-react';

export default function OrderSuccessModal({ isOpen, onClose, winnerPlatform, basketData, currentLocation }) {
  const [countdown, setCountdown] = useState(540); // 9 minutes in seconds
  const [orderStep, setOrderStep] = useState(1); // 1: Confirmed, 2: Packing, 3: Out for delivery

  useEffect(() => {
    if (!isOpen) return;

    setCountdown(540);
    setOrderStep(1);

    const stepTimer1 = setTimeout(() => setOrderStep(2), 3000);
    const stepTimer2 = setTimeout(() => setOrderStep(3), 7000);

    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);
      clearInterval(interval);
    };
  }, [isOpen]);

  if (!isOpen || !winnerPlatform) return null;

  const minutes = Math.floor(countdown / 60);
  const seconds = countdown % 60;
  const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  const orderId = `QS-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 text-white p-6 text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-16 h-16 rounded-full bg-white text-emerald-600 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-700/30">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold uppercase tracking-wider mb-2">
            Order Dispatched to {winnerPlatform.platformName}
          </div>

          <h2 className="text-2xl font-black">Order Placed Successfully!</h2>
          <p className="text-xs text-emerald-100 mt-1">
            Order ID: <strong>{orderId}</strong> • Total Paid: <strong>₹{winnerPlatform.finalTotal}</strong>
          </p>
        </div>

        {/* Live Tracking Content */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Live Countdown & Rider Banner */}
          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center">
                <Bike className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <div className="text-xs font-semibold text-purple-700 uppercase tracking-wider">
                  Live Delivery Countdown
                </div>
                <div className="text-2xl font-black text-slate-900 font-mono">
                  {formattedTime} mins
                </div>
              </div>
            </div>
            <div className="text-right text-xs font-bold text-slate-600">
              <div>Rider: Rajesh K.</div>
              <div className="text-[11px] text-emerald-600 flex items-center gap-1 justify-end">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>On the way</span>
              </div>
            </div>
          </div>

          {/* Delivery Steps Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span className={orderStep >= 1 ? 'text-purple-600' : 'text-slate-400'}>1. Dark Store Confirmed</span>
              <span className={orderStep >= 2 ? 'text-purple-600' : 'text-slate-400'}>2. Groceries Packed</span>
              <span className={orderStep >= 3 ? 'text-purple-600' : 'text-slate-400'}>3. Out for Delivery</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-600 to-emerald-500 transition-all duration-700"
                style={{ width: orderStep === 1 ? '33%' : orderStep === 2 ? '66%' : '100%' }}
              />
            </div>
          </div>

          {/* Dark Store & Destination Details */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2 text-slate-600">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-800">Delivering to:</strong> {currentLocation?.name} ({currentLocation?.pincode})
              </div>
            </div>
            <div className="flex items-start gap-2">
              <ShoppingBag className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-800">Fulfilled by:</strong> {winnerPlatform.platformName} Dark Store Hub #{currentLocation?.pincode?.slice(3) || '102'}
              </div>
            </div>
          </div>

          {/* Ordered Items Summary */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Items in this Order ({winnerPlatform.items?.length || 0})
            </h4>
            <div className="bg-slate-50 rounded-2xl border border-slate-200/80 divide-y divide-slate-200/60 overflow-hidden text-xs">
              {winnerPlatform.items?.map((item) => (
                <div key={item.productId} className="p-3 flex items-center justify-between">
                  <div>
                    <strong className="text-slate-800">{item.quantity}x</strong> {item.name}
                    <div className="text-[11px] text-slate-500">{item.unit}</div>
                  </div>
                  <div className="font-bold text-slate-800">₹{item.lineTotal}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <div className="text-xs text-slate-500">
            Real-time status synced with {winnerPlatform.platformName}
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-colors shadow-sm"
          >
            Back to QuickScan
          </button>
        </div>
      </div>
    </div>
  );
}
