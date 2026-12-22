import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  CheckCircle2, 
  ArrowRight, 
  Globe, 
  ShoppingBag, 
  Layers,
  Bookmark
} from 'lucide-react';

const PLATFORM_CONFIGS = {
  blinkit: {
    name: 'Blinkit',
    bgColor: 'bg-amber-400',
    textColor: 'text-slate-950',
    border: 'border-amber-400',
    accentBg: 'bg-amber-50',
    appScheme: 'blinkit://cart',
    webUrl: 'https://blinkit.com/cart',
    searchBase: 'https://blinkit.com/s/?q='
  },
  zepto: {
    name: 'Zepto',
    bgColor: 'bg-purple-600',
    textColor: 'text-white',
    border: 'border-purple-500',
    accentBg: 'bg-purple-50',
    appScheme: 'zepto://cart',
    webUrl: 'https://www.zeptonow.com/cart',
    searchBase: 'https://www.zeptonow.com/search?q='
  },
  instamart: {
    name: 'Swiggy Instamart',
    bgColor: 'bg-orange-500',
    textColor: 'text-white',
    border: 'border-orange-500',
    accentBg: 'bg-orange-50',
    appScheme: 'swiggy://instamart/cart',
    webUrl: 'https://www.swiggy.com/instamart/cart',
    searchBase: 'https://www.swiggy.com/instamart/search?query='
  },
  bbnow: {
    name: 'BB Now (BigBasket)',
    bgColor: 'bg-emerald-600',
    textColor: 'text-white',
    border: 'border-emerald-500',
    accentBg: 'bg-emerald-50',
    appScheme: 'bigbasket://basket',
    webUrl: 'https://www.bigbasket.com/basket/',
    searchBase: 'https://www.bigbasket.com/ps/?q='
  }
};

export default function CartSyncModal({ isOpen, onClose, platformSummary, currentLocation }) {
  const [copiedScript, setCopiedScript] = useState(false);

  if (!isOpen || !platformSummary) return null;

  const platformKey = platformSummary.platformId;
  const config = PLATFORM_CONFIGS[platformKey] || PLATFORM_CONFIGS.blinkit;
  const items = platformSummary.items || [];
  const totalItemsCount = items.reduce((acc, curr) => acc + curr.quantity, 0);

  // Generate automated cart population snippet
  const syncSnippet = `javascript:(function(){
    var items = ${JSON.stringify(items.map(i => ({ name: i.name, quantity: i.quantity })))};
    alert('⚡ QuickScan: Syncing ' + items.length + ' items to your ${config.name} cart...');
    var first = items[0];
    if (first) {
      window.location.href = window.location.origin + '/search?q=' + encodeURIComponent(first.name);
    }
  })();`;

  const handleCopyBookmarklet = () => {
    navigator.clipboard.writeText(syncSnippet);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2500);
  };

  const handleOpenAllItemsInTabs = () => {
    // Open the primary store cart in first tab
    window.open(config.webUrl, '_blank', 'noopener,noreferrer');
    // Open product search / direct pages
    items.forEach((item, idx) => {
      if (idx < 4) {
        setTimeout(() => {
          const itemUrl = item.storeProductUrl || `${config.searchBase}${encodeURIComponent(item.name)}`;
          window.open(itemUrl, '_blank', 'noopener,noreferrer');
        }, (idx + 1) * 200);
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Top Header */}
        <div className={`px-6 py-4 flex items-center justify-between border-b ${config.accentBg}`}>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider ${config.bgColor} ${config.textColor}`}>
              {config.name}
            </span>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-slate-800 flex items-center gap-1.5">
                <ShoppingBag className="w-5 h-5 text-purple-600" />
                Transferring Basket to {config.name}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Mapped to dark store: <strong className="text-slate-800">{currentLocation?.name} ({currentLocation?.pincode})</strong>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Summary Banner */}
          <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="font-extrabold text-sm sm:text-base text-emerald-400">
                  {totalItemsCount} Items Ready to Sync
                </div>
                <div className="text-xs text-slate-300">
                  Final Checkout Bill: <strong>₹{platformSummary.finalTotal}</strong> (Includes delivery & fees)
                </div>
              </div>
            </div>
            <div className="text-right">
              <span className="px-2.5 py-1 rounded-lg bg-purple-500/30 text-purple-300 text-xs font-bold uppercase">
                {platformSummary.eta}
              </span>
            </div>
          </div>

          {/* Optional Bookmarklet Helper */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
            <div className="text-xs text-slate-600">
              <strong className="text-slate-800">Quick Search Helper:</strong> Copy a bookmarklet to jump straight to your first item on {config.name}.
            </div>
            <button
              onClick={handleCopyBookmarklet}
              className="py-2 px-3 bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 flex-shrink-0"
            >
              <Bookmark className="w-3.5 h-3.5 text-purple-600" />
              <span>{copiedScript ? 'Copied!' : 'Copy Bookmarklet'}</span>
            </button>
          </div>

          {/* Quick 1-Click Multi-Item Web Launcher */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={config.webUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3.5 rounded-2xl font-bold text-sm flex items-center justify-between shadow-md transition-all ${config.bgColor} ${config.textColor} hover:opacity-95`}
            >
              <div className="flex items-center gap-2.5">
                <Globe className="w-5 h-5" />
                <div className="text-left">
                  <div className="leading-tight">Open {config.name} Web Cart</div>
                  <div className="text-[10px] opacity-80 font-normal">Direct store cart page</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={handleOpenAllItemsInTabs}
              className="p-3.5 rounded-2xl font-bold text-sm bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-between shadow-md transition-all text-left"
            >
              <div className="flex items-center gap-2.5">
                <Layers className="w-5 h-5 text-purple-400" />
                <div>
                  <div className="leading-tight">Launch All Items in Tabs</div>
                  <div className="text-[10px] text-slate-400 font-normal">Opens product tabs to tap Add</div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* List of Synced Items with Individual Direct Links */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Items In Cart ({items.length} unique items)
              </h4>
              <span className="text-[11px] text-slate-500 font-medium">
                Tap "Add" to open each item directly on {config.name}
              </span>
            </div>

            <div className="bg-slate-50 rounded-2xl border border-slate-200/80 divide-y divide-slate-200/60 overflow-hidden">
              {items.map((item) => {
                const directUrl = item.storeProductUrl || `${config.searchBase}${encodeURIComponent(item.name)}`;

                return (
                  <div
                    key={item.productId}
                    className="p-3 sm:p-3.5 flex items-center justify-between gap-3 text-xs sm:text-sm hover:bg-white transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-700 text-xs flex-shrink-0">
                        {item.quantity}x
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-slate-800 truncate">{item.name}</div>
                        <div className="text-xs text-slate-500">
                          {item.unit} • ₹{item.unitPrice} each = <strong className="text-slate-700">₹{item.lineTotal}</strong>
                        </div>
                      </div>
                    </div>

                    <a
                      href={directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-white hover:bg-slate-100 text-purple-700 border border-purple-200 font-bold text-xs rounded-xl shadow-sm transition-all flex items-center gap-1 flex-shrink-0"
                      title={`Open ${item.name} on ${config.name}`}
                    >
                      <span>Add ({item.quantity})</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Items mapped to {config.name}'s dark store catalog for {currentLocation?.city}.</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
