import React from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  Trophy, 
  Zap, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

const PLATFORM_STYLES = {
  blinkit: {
    badge: 'bg-amber-400 text-slate-950',
    border: 'border-amber-300',
    cardBg: 'bg-amber-50/40',
    btn: 'bg-amber-400 hover:bg-amber-500 text-slate-900',
    text: 'text-amber-900'
  },
  zepto: {
    badge: 'bg-purple-600 text-white',
    border: 'border-purple-300',
    cardBg: 'bg-purple-50/40',
    btn: 'bg-purple-600 hover:bg-purple-700 text-white',
    text: 'text-purple-900'
  },
  instamart: {
    badge: 'bg-orange-500 text-white',
    border: 'border-orange-300',
    cardBg: 'bg-orange-50/40',
    btn: 'bg-orange-500 hover:bg-orange-600 text-white',
    text: 'text-orange-900'
  },
  bbnow: {
    badge: 'bg-emerald-600 text-white',
    border: 'border-emerald-300',
    cardBg: 'bg-emerald-50/40',
    btn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    text: 'text-emerald-900'
  }
};

export default function SmartBasketModal({ 
  isOpen, 
  onClose, 
  basketData, 
  onUpdateQuantity, 
  onClearBasket,
  onSelectPlatformSync,
  currentLocation 
}) {
  if (!isOpen) return null;

  const hasItems = basketData && basketData.platforms && basketData.platforms.length > 0;
  const winner = basketData?.winner;
  const fastest = basketData?.fastestWinner;
  const maxSavings = basketData?.maxSavings || 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                Smart Basket Cart Comparison
              </h2>
              {hasItems && (
                <span className="px-2 py-0.5 text-xs font-bold bg-purple-100 text-purple-700 rounded-full">
                  {basketData.itemCount} items
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Comparing checkout total (Groceries + Delivery + Handling Fees) for {currentLocation?.name}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {hasItems && (
              <button
                onClick={onClearBasket}
                className="text-xs font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {!hasItems ? (
            <div className="py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mx-auto mb-3">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-800 text-lg">Your Smart Basket is Empty</h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto mt-1">
                Add everyday essentials (milk, bread, snacks, cola) from the search results to see which app gives you the cheapest total checkout bill!
              </p>
              <button
                onClick={onClose}
                className="mt-5 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm rounded-xl shadow-sm transition-all"
              >
                Browse & Add Items
              </button>
            </div>
          ) : (
            <>
              {/* Winner Announcement Banner */}
              {winner && (
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-600 text-white shadow-lg shadow-emerald-600/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-amber-300 flex-shrink-0">
                      <Trophy className="w-6 h-6 fill-current" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-emerald-100">
                        Cheapest Total Checkout
                      </div>
                      <div className="text-lg sm:text-xl font-black">
                        {winner.platformName} is the Winner!
                      </div>
                      <div className="text-xs text-emerald-100 font-medium mt-0.5">
                        {maxSavings > 0 ? (
                          <span>You save <strong className="text-white underline font-bold">₹{maxSavings}</strong> compared to the highest app!</span>
                        ) : (
                          <span>All apps have identical pricing for these items.</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectPlatformSync(winner)}
                    className="px-5 py-2.5 bg-white text-emerald-900 hover:bg-emerald-50 font-extrabold text-sm rounded-xl shadow-md flex items-center gap-1.5 transition-all flex-shrink-0"
                  >
                    <span>Checkout on {winner.platformName.split(' ')[0]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* 4-Platform Cost Breakdown Cards */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Checkout Cost Breakdown by Platform
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {basketData.platforms.map((p) => {
                    const style = PLATFORM_STYLES[p.platformId] || PLATFORM_STYLES.blinkit;

                    return (
                      <div
                        key={p.platformId}
                        className={`rounded-2xl border-2 p-4 flex flex-col justify-between transition-all ${
                          p.isCheapest
                            ? 'border-emerald-500 bg-emerald-50/50 shadow-md ring-2 ring-emerald-500/20'
                            : `${style.border} bg-white`
                        }`}
                      >
                        <div>
                          {/* Platform Title & Badge */}
                          <div className="flex items-center justify-between mb-2">
                            <span className={`px-2 py-0.5 rounded-lg text-xs font-bold ${style.badge}`}>
                              {p.platformName}
                            </span>
                            {p.isCheapest && (
                              <span className="px-1.5 py-0.5 bg-emerald-600 text-white text-[10px] font-extrabold uppercase rounded">
                                Lowest Bill
                              </span>
                            )}
                          </div>

                          {/* Delivery Speed */}
                          <div className="flex items-center gap-1 text-xs font-semibold text-slate-600 mb-3">
                            <Zap className="w-3.5 h-3.5 text-purple-600" />
                            <span>ETA: {p.eta}</span>
                          </div>

                          {/* Cost Breakdown */}
                          <div className="space-y-1.5 text-xs text-slate-600 border-t border-b border-slate-100 py-3 mb-3">
                            <div className="flex justify-between">
                              <span>Items Subtotal</span>
                              <span className="font-semibold text-slate-800">₹{p.itemsSubtotal}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Delivery Fee</span>
                              <span className={`font-semibold ${p.deliveryFee === 0 ? 'text-emerald-600' : 'text-slate-800'}`}>
                                {p.deliveryFee === 0 ? 'FREE' : `₹${p.deliveryFee}`}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>Handling Fee</span>
                              <span className="font-semibold text-slate-800">₹{p.handlingFee}</span>
                            </div>

                            {p.amountNeededForFreeDelivery > 0 && (
                              <div className="text-[10px] text-amber-700 bg-amber-50 p-1.5 rounded border border-amber-200 mt-1">
                                Add ₹{p.amountNeededForFreeDelivery} more for Free Delivery!
                              </div>
                            )}
                          </div>

                          {/* Final Total */}
                          <div className="flex items-baseline justify-between mb-4">
                            <span className="text-xs font-bold text-slate-500">Total Bill</span>
                            <span className="text-2xl font-black text-slate-900">
                              ₹{p.finalTotal}
                            </span>
                          </div>
                        </div>

                        {/* Outbound Sync & Order Button */}
                        <button
                          onClick={() => onSelectPlatformSync(p)}
                          className={`w-full py-2 px-3 rounded-xl text-xs font-bold text-center flex items-center justify-center gap-1.5 transition-all shadow-sm ${style.btn}`}
                        >
                          <span>Checkout on {p.platformName.split(' ')[0]}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Items in Basket Details Table */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Selected Items in Basket
                </h4>
                <div className="bg-slate-50 rounded-2xl border border-slate-200/80 divide-y divide-slate-200/60 overflow-hidden">
                  {basketData.platforms[0]?.items.map((item) => (
                    <div
                      key={item.productId}
                      className="p-3 sm:p-4 flex items-center justify-between gap-3 text-xs sm:text-sm"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        {item.image && (
                          <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex-shrink-0 p-1 flex items-center justify-center shadow-sm">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="max-w-full max-h-full object-contain"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="font-bold text-slate-800 truncate">{item.name}</div>
                          <div className="text-xs text-slate-500">Pack: {item.unit}</div>
                        </div>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex items-center gap-2 bg-white border border-slate-200 px-2 py-1 rounded-xl shadow-sm">
                        <button
                          onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
                          className="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 font-bold"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-extrabold text-slate-900 w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
                          className="w-6 h-6 rounded-lg bg-purple-600 text-white hover:bg-purple-700 flex items-center justify-center font-bold"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Remove item */}
                      <button
                        onClick={() => onUpdateQuantity(item.productId, 0)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Prices update dynamically based on local dark stores and live fee waivers.</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-xl transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
