import React from 'react';
import { 
  X, 
  ExternalLink, 
  Clock, 
  Plus, 
  Minus, 
  ShieldCheck, 
  Zap, 
  TrendingDown, 
  Truck 
} from 'lucide-react';

const PLATFORM_THEMES = {
  blinkit: {
    badge: 'bg-amber-400 text-slate-900',
    btn: 'bg-amber-400 hover:bg-amber-500 text-slate-950',
    border: 'border-amber-200'
  },
  zepto: {
    badge: 'bg-purple-600 text-white',
    btn: 'bg-purple-600 hover:bg-purple-700 text-white',
    border: 'border-purple-200'
  },
  instamart: {
    badge: 'bg-orange-500 text-white',
    btn: 'bg-orange-500 hover:bg-orange-600 text-white',
    border: 'border-orange-200'
  },
  bbnow: {
    badge: 'bg-emerald-600 text-white',
    btn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    border: 'border-emerald-200'
  }
};

export default function ProductDetailModal({ 
  product, 
  onClose, 
  basketItem, 
  onAddToBasket, 
  onUpdateQuantity,
  currentLocation 
}) {
  if (!product) return null;

  const quantityInBasket = basketItem ? basketItem.quantity : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-600">
              Live Product Comparison
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Top Info */}
          <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
            <div className="w-36 h-36 rounded-2xl bg-white border border-slate-100 overflow-hidden flex-shrink-0 p-2 flex items-center justify-center shadow-inner/5">
              <img
                src={product.image}
                alt={product.name}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            <div className="flex-1 text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-600">
                {product.brand}
              </span>
              <h2 className="text-xl font-extrabold text-slate-900 leading-snug mt-0.5">
                {product.name}
              </h2>
              <div className="text-xs font-semibold text-slate-500 mt-1">
                Pack Size: <span className="text-slate-800 font-bold">{product.unit}</span> • MRP: ₹{product.mrp}
              </div>

              {/* Price summary badge */}
              <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-1.5">
                  <TrendingDown className="w-4 h-4 text-emerald-600" />
                  <span>Lowest: ₹{product.lowestPrice} on {product.cheapestPlatform}</span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-800 text-xs font-bold flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-purple-600 fill-current" />
                  <span>Fastest: {product.fastestEta} ({product.fastestPlatform})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Store Comparison Cards */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Available at 4 Quick-Commerce Stores in {currentLocation?.city}
            </h4>

            <div className="space-y-3">
              {product.offers.map((offer) => {
                const theme = PLATFORM_THEMES[offer.platformId] || PLATFORM_THEMES.blinkit;

                return (
                  <div
                    key={offer.platformId}
                    className={`p-4 rounded-2xl border flex items-center justify-between gap-3 transition-all ${
                      offer.isCheapest
                        ? 'border-emerald-500 bg-emerald-50/40 ring-2 ring-emerald-500/10'
                        : `${theme.border} bg-white hover:bg-slate-50/50`
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${theme.badge}`}>
                        {offer.platformName}
                      </span>
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-lg font-black text-slate-900">
                            ₹{offer.price}
                          </span>
                          {offer.mrp > offer.price && (
                            <span className="text-xs text-slate-400 line-through">
                              ₹{offer.mrp}
                            </span>
                          )}
                          {offer.discountPercentage > 0 && (
                            <span className="text-xs font-bold text-emerald-600">
                              {offer.discountPercentage}% OFF
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {offer.eta}
                          </span>
                          <span>•</span>
                          <span>Free deliv over ₹{offer.freeDeliveryThreshold}</span>
                        </div>
                      </div>
                    </div>

                    <a
                      href={offer.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${theme.btn}`}
                    >
                      <span>Buy at {offer.platformName.split(' ')[0]}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer with Basket CTA */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <div className="text-xs text-slate-500">
            Compare with other groceries in your cart
          </div>

          {quantityInBasket === 0 ? (
            <button
              onClick={() => onAddToBasket(product.id)}
              className="flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm rounded-xl shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add to Smart Basket</span>
            </button>
          ) : (
            <div className="flex items-center gap-3 bg-white border border-purple-200 px-3 py-1.5 rounded-xl shadow-sm">
              <span className="text-xs font-bold text-slate-600">In Basket:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onUpdateQuantity(product.id, quantityInBasket - 1)}
                  className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 font-bold"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-sm font-extrabold text-purple-900 w-5 text-center">
                  {quantityInBasket}
                </span>
                <button
                  onClick={() => onUpdateQuantity(product.id, quantityInBasket + 1)}
                  className="w-7 h-7 rounded-lg bg-purple-600 text-white hover:bg-purple-700 flex items-center justify-center font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
