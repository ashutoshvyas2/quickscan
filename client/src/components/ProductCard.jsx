import React from 'react';
import { 
  ExternalLink, 
  Clock, 
  Plus, 
  Minus, 
  Check, 
  Zap, 
  TrendingDown,
  AlertCircle
} from 'lucide-react';

const PLATFORM_COLORS = {
  blinkit: {
    border: 'border-amber-200',
    bg: 'bg-amber-50/50',
    btn: 'bg-amber-400 hover:bg-amber-500 text-slate-900',
    badge: 'bg-amber-100 text-amber-900 border-amber-300'
  },
  zepto: {
    border: 'border-purple-200',
    bg: 'bg-purple-50/50',
    btn: 'bg-purple-600 hover:bg-purple-700 text-white',
    badge: 'bg-purple-100 text-purple-900 border-purple-300'
  },
  instamart: {
    border: 'border-orange-200',
    bg: 'bg-orange-50/50',
    btn: 'bg-orange-500 hover:bg-orange-600 text-white',
    badge: 'bg-orange-100 text-orange-900 border-orange-300'
  },
  bbnow: {
    border: 'border-emerald-200',
    bg: 'bg-emerald-50/50',
    btn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    badge: 'bg-emerald-100 text-emerald-900 border-emerald-300'
  }
};

export default function ProductCard({ 
  product, 
  basketItem, 
  onAddToBasket, 
  onUpdateQuantity,
  onOpenDetail
}) {
  const quantityInBasket = basketItem ? basketItem.quantity : 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
      {/* Top Banner: Best Deal & Fastest info */}
      <div className="bg-slate-900 text-white px-4 py-2 flex items-center justify-between text-xs font-semibold">
        <div className="flex items-center gap-1.5 text-emerald-400">
          <TrendingDown className="w-3.5 h-3.5" />
          <span>Cheapest on <strong className="text-white underline decoration-emerald-400 underline-offset-2">{product.cheapestPlatform}</strong> (₹{product.lowestPrice})</span>
        </div>
        <div className="flex items-center gap-1 text-purple-300">
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>Fastest: {product.fastestEta}</span>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        {/* Product Basic Info */}
        <div className="flex gap-4 mb-4">
          <div 
            onClick={() => onOpenDetail(product)}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-white border border-slate-100 flex-shrink-0 overflow-hidden cursor-pointer group p-1.5 flex items-center justify-center shadow-inner/5"
          >
            <img
              src={product.image}
              alt={product.name}
              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-purple-600 mb-0.5">
              {product.brand}
            </div>
            <h3 
              onClick={() => onOpenDetail(product)}
              className="font-bold text-slate-800 text-sm sm:text-base leading-snug line-clamp-2 hover:text-purple-600 cursor-pointer transition-colors"
            >
              {product.name}
            </h3>
            <div className="text-xs text-slate-500 mt-1 font-medium">
              Pack Size: <span className="text-slate-800 font-semibold">{product.unit}</span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-xs text-slate-400 line-through">MRP ₹{product.mrp}</span>
              {product.maxPriceSpread > 0 && (
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                  Save ₹{product.maxPriceSpread} vs highest
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 4-App Price Comparison Matrix */}
        <div className="mb-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Live Prices & Delivery Times
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {product.offers.map((offer) => {
              const theme = PLATFORM_COLORS[offer.platformId] || {
                border: 'border-slate-200',
                bg: 'bg-slate-50',
                btn: 'bg-slate-800 text-white',
                badge: 'bg-slate-100'
              };

              return (
                <div
                  key={offer.platformId}
                  className={`p-2.5 rounded-xl border relative flex flex-col justify-between transition-all ${
                    offer.isCheapest
                      ? 'border-emerald-500 bg-emerald-50/40 ring-2 ring-emerald-500/20 shadow-sm'
                      : `${theme.border} ${theme.bg}`
                  } ${!offer.inStock ? 'opacity-60 bg-slate-100 border-slate-200' : ''}`}
                >
                  {/* Cheapest ribbon */}
                  {offer.isCheapest && offer.inStock && (
                    <div className="absolute -top-2 left-2 px-1.5 py-0.2 bg-emerald-600 text-white text-[9px] font-bold uppercase tracking-wider rounded shadow-sm">
                      Lowest Price
                    </div>
                  )}

                  <div>
                    {/* Platform logo / name */}
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1">
                      <span>{offer.platformName.split(' ')[0]}</span>
                      {offer.isFastest && offer.inStock && (
                        <span className="text-[10px] text-purple-600 font-bold flex items-center gap-0.5" title="Fastest Delivery">
                          ⚡
                        </span>
                      )}
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-1 my-0.5">
                      <span className="text-base font-extrabold text-slate-900">
                        ₹{offer.price}
                      </span>
                      {offer.mrp > offer.price && (
                        <span className="text-[10px] text-slate-400 line-through">
                          ₹{offer.mrp}
                        </span>
                      )}
                    </div>

                    {/* Delivery ETA */}
                    <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500 mb-2">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{offer.inStock ? offer.eta : 'Out of stock'}</span>
                    </div>
                  </div>

                  {/* 1-Tap Outbound Order Link */}
                  {offer.inStock ? (
                    <a
                      href={offer.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all ${theme.btn} shadow-sm`}
                      title={`Order directly on ${offer.platformName}`}
                    >
                      <span>Order</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <div className="w-full py-1 text-[10px] font-medium text-slate-400 text-center bg-slate-100 rounded">
                      Unavailable
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Card Actions: Add to Smart Basket */}
        <div className="pt-3 border-t border-slate-100 mt-auto flex items-center justify-between">
          <div className="text-xs text-slate-500">
            Compare in your total cart
          </div>

          {quantityInBasket === 0 ? (
            <button
              onClick={() => onAddToBasket(product.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-purple-600 hover:text-white text-slate-700 text-xs font-bold rounded-xl transition-all shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add to Basket</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-purple-50 border border-purple-200 px-2 py-1 rounded-xl">
              <button
                onClick={() => onUpdateQuantity(product.id, quantityInBasket - 1)}
                className="w-6 h-6 rounded-lg bg-white shadow-sm flex items-center justify-center text-purple-700 hover:bg-purple-100 text-xs font-bold"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-xs font-extrabold text-purple-900 w-4 text-center">
                {quantityInBasket}
              </span>
              <button
                onClick={() => onUpdateQuantity(product.id, quantityInBasket + 1)}
                className="w-6 h-6 rounded-lg bg-purple-600 text-white shadow-sm flex items-center justify-center hover:bg-purple-700 text-xs font-bold"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
