import React, { useState, useEffect } from 'react';
import { 
  X, 
  ExternalLink, 
  CheckCircle2, 
  Copy, 
  Check, 
  ArrowRight, 
  Smartphone, 
  Globe, 
  Zap, 
  ShoppingBag, 
  Layers,
  Puzzle,
  Download,
  Bookmark,
  Info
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
  const [extensionInstalled, setExtensionInstalled] = useState(false);
  const [isSyncingViaExt, setIsSyncingViaExt] = useState(false);

  // Check if Chrome extension is active
  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data?.type === 'QUICKSCAN_EXTENSION_INSTALLED' || event.data?.type === 'QUICKSCAN_PONG') {
        setExtensionInstalled(true);
      }
      if (event.data?.type === 'QUICKSCAN_SYNC_STARTED') {
        setIsSyncingViaExt(true);
      }
    };

    window.addEventListener('message', handleMessage);
    window.postMessage({ type: 'QUICKSCAN_PING' }, '*');

    return () => window.removeEventListener('message', handleMessage);
  }, [isOpen]);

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

  const handleTriggerExtensionSync = () => {
    setIsSyncingViaExt(true);
    window.postMessage({
      type: 'QUICKSCAN_TRIGGER_CART_SYNC',
      platform: platformKey,
      items: items.map(i => ({ name: i.name, quantity: i.quantity, unit: i.unit })),
      location: currentLocation
    }, '*');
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

          {/* Core Feature: Chrome Extension Direct Auto-Sync */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-50 via-indigo-50 to-purple-50 border-2 border-purple-200">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center font-bold">
                  <Puzzle className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
                    <span>Automated Browser Cart Sync</span>
                    {extensionInstalled ? (
                      <span className="px-2 py-0.2 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase">
                        Extension Active ✓
                      </span>
                    ) : (
                      <span className="px-2 py-0.2 rounded-md bg-amber-100 text-amber-800 text-[10px] font-extrabold uppercase">
                        Extension Ready
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-600">
                    Directly injects items into {config.name}'s real cart without manual searching.
                  </div>
                </div>
              </div>
            </div>

            {extensionInstalled ? (
              <button
                onClick={handleTriggerExtensionSync}
                className="w-full py-3 px-4 rounded-xl font-black text-sm bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-md shadow-purple-600/20 flex items-center justify-center gap-2 transition-all"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>{isSyncingViaExt ? 'Syncing to ' + config.name + '...' : 'Auto-Sync Cart into ' + config.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="bg-white p-3 rounded-xl border border-purple-100 text-xs space-y-2">
                <div className="text-slate-700 font-medium flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-purple-600 flex-shrink-0" />
                  <span>
                    To auto-populate your cart in 1 click, load the built-in QuickScan extension:
                  </span>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg font-mono text-[11px] text-slate-800 flex items-center justify-between">
                  <span>chrome://extensions ➔ "Load Unpacked" ➔ select folder: quickscan/extension</span>
                </div>
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={handleTriggerExtensionSync}
                    className="flex-1 py-2 px-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-all text-center flex items-center justify-center gap-1"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Try Auto-Sync</span>
                  </button>
                  <button
                    onClick={handleCopyBookmarklet}
                    className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg transition-all flex items-center gap-1"
                  >
                    <Bookmark className="w-3.5 h-3.5 text-purple-600" />
                    <span>{copiedScript ? 'Copied Bookmarklet!' : 'Copy 1-Click Bookmarklet'}</span>
                  </button>
                </div>
              </div>
            )}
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
