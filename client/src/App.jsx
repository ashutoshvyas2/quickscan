import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar.jsx';
import SearchBar from './components/SearchBar.jsx';
import CategoryPills from './components/CategoryPills.jsx';
import PlatformLegend from './components/PlatformLegend.jsx';
import ProductCard from './components/ProductCard.jsx';
import SmartBasketModal from './components/SmartBasketModal.jsx';
import LocationModal from './components/LocationModal.jsx';
import ProductDetailModal from './components/ProductDetailModal.jsx';
import CartSyncModal from './components/CartSyncModal.jsx';
import { 
  ArrowUpDown, 
  Sparkles, 
  ShoppingBag, 
  Trophy, 
  Loader2, 
  Zap, 
  TrendingDown, 
  ShieldCheck,
  Check,
  Navigation,
  X
} from 'lucide-react';

export default function App() {
  // Application State
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(() => {
    try {
      const saved = localStorage.getItem('quickscan_location');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [isDetectingGps, setIsDetectingGps] = useState(false);
  const [gpsBanner, setGpsBanner] = useState(null);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [sortBy, setSortBy] = useState('cheapest');
  
  // Products & Loading
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Basket State
  const [basket, setBasket] = useState(() => {
    try {
      const saved = localStorage.getItem('quickscan_basket');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [basketData, setBasketData] = useState(null);

  // Modals
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isBasketModalOpen, setIsBasketModalOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState(null);
  const [syncPlatform, setSyncPlatform] = useState(null);

  // Handle location update (manual or GPS)
  const handleSelectLocation = useCallback((loc, isManual = false) => {
    const updated = isManual ? { ...loc, manual: true } : loc;
    setSelectedLocation(updated);
    localStorage.setItem('quickscan_location', JSON.stringify(updated));
  }, []);

  // Detect live GPS location
  const detectLiveGps = useCallback(async (isAutoOnEntry = false) => {
    if (!navigator.geolocation) return;

    // If auto-detecting on entry and user already manually chose a specific location, respect choice
    if (isAutoOnEntry) {
      try {
        const saved = localStorage.getItem('quickscan_location');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.manual) {
            return;
          }
        }
      } catch {}
    }

    setIsDetectingGps(true);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch('/api/locations/detect-gps', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ latitude, longitude })
          });
          const json = await res.json();
          if (json.success && json.data) {
            handleSelectLocation(json.data, false);
            setGpsBanner(`Live GPS detected: ${json.data.name} (${json.data.pincode})`);
            setTimeout(() => setGpsBanner(null), 6000);
          }
        } catch (err) {
          console.error('Error resolving GPS location', err);
        } finally {
          setIsDetectingGps(false);
        }
      },
      (err) => {
        setIsDetectingGps(false);
        console.log('GPS prompt skipped or denied:', err.message);
      },
      { timeout: 8000, enableHighAccuracy: true, maximumAge: 60000 }
    );
  }, [handleSelectLocation]);

  // 1. Initial Load: Locations, Categories, Saved Location & Auto GPS on entry
  useEffect(() => {
    const initApp = async () => {
      try {
        const [locRes, catRes] = await Promise.all([
          fetch('/api/locations').then(r => r.json()),
          fetch('/api/categories').then(r => r.json())
        ]);

        let savedLoc = null;
        try {
          const saved = localStorage.getItem('quickscan_location');
          if (saved) savedLoc = JSON.parse(saved);
        } catch {}

        if (locRes.success && locRes.data.length > 0) {
          setLocations(locRes.data);
          if (savedLoc) {
            setSelectedLocation(savedLoc);
          } else {
            // Default fallback until GPS arrives
            const defaultLoc = locRes.data.find(l => l.id === 'blr-indiranagar') || locRes.data[0];
            setSelectedLocation(defaultLoc);
          }
        }

        if (catRes.success) {
          setCategories(catRes.data);
        }

        // Trigger live GPS auto-detection on entry!
        detectLiveGps(true);
      } catch (err) {
        console.error('Failed to initialize app data', err);
      }
    };

    initApp();
  }, [detectLiveGps]);

  // 2. Fetch Products whenever Query, Category, Location, or Sort changes
  const fetchProducts = useCallback(async () => {
    if (!selectedLocation) return;
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        q: submittedQuery,
        category: activeCategory,
        location: selectedLocation.id,
        sortBy
      });
      const res = await fetch(`/api/search?${params.toString()}`);
      const json = await res.json();
      if (json.success) {
        setProducts(json.data);
      }
    } catch (err) {
      console.error('Error fetching products', err);
    } finally {
      setIsLoading(false);
    }
  }, [submittedQuery, activeCategory, selectedLocation, sortBy]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // 3. Basket Management & Comparison Calculation
  useEffect(() => {
    localStorage.setItem('quickscan_basket', JSON.stringify(basket));

    if (basket.length === 0) {
      setBasketData(null);
      return;
    }

    const calculateBasket = async () => {
      try {
        const res = await fetch('/api/compare-basket', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items: basket,
            locationId: selectedLocation ? selectedLocation.id : 'blr-indiranagar'
          })
        });
        const json = await res.json();
        if (json.success) {
          setBasketData(json.data);
        }
      } catch (err) {
        console.error('Error calculating basket', err);
      }
    };

    calculateBasket();
  }, [basket, selectedLocation]);

  const handleAddToBasket = (productId) => {
    setBasket(prev => {
      const existing = prev.find(item => item.productId === productId);
      if (existing) {
        return prev.map(item =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    setBasket(prev => {
      if (newQuantity <= 0) {
        return prev.filter(item => item.productId !== productId);
      }
      return prev.map(item =>
        item.productId === productId ? { ...item, quantity: newQuantity } : item
      );
    });
  };

  const handleClearBasket = () => {
    setBasket([]);
  };

  const totalBasketCount = basket.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-purple-500 selection:text-white pb-20 sm:pb-12">
      {/* Header Navigation */}
      <Navbar
        currentLocation={selectedLocation}
        onOpenLocationModal={() => setIsLocationModalOpen(true)}
        onOpenBasketModal={() => setIsBasketModalOpen(true)}
        basketCount={totalBasketCount}
        isDetectingGps={isDetectingGps}
      />

      {/* Live GPS Notification Banner */}
      {gpsBanner && (
        <div className="bg-emerald-600 text-white text-xs font-semibold px-4 py-2 flex items-center justify-between shadow-sm animate-fadeIn">
          <div className="flex items-center gap-2 max-w-4xl mx-auto w-full">
            <Navigation className="w-3.5 h-3.5 text-amber-300 animate-bounce flex-shrink-0" />
            <span className="truncate">{gpsBanner}</span>
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="ml-auto underline text-emerald-100 hover:text-white text-xs font-bold whitespace-nowrap pl-2"
            >
              Change
            </button>
            <button
              onClick={() => setGpsBanner(null)}
              className="p-0.5 hover:bg-emerald-700 rounded text-emerald-200 ml-2"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-purple-900 via-indigo-950 to-slate-900 text-white pt-10 pb-14 px-4 sm:px-6 relative overflow-hidden">
        {/* Glow orbs background */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/4 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-purple-200 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Price Scanner for 10-Minute Groceries</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Stop Overpaying for Quick Groceries.
          </h1>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-medium">
            Compare live prices, delivery times, and total checkout bills across{' '}
            <strong className="text-amber-300">Blinkit</strong>,{' '}
            <strong className="text-purple-300">Zepto</strong>,{' '}
            <strong className="text-orange-300">Swiggy Instamart</strong>, and{' '}
            <strong className="text-emerald-300">BB Now</strong> in seconds.
          </p>

          {/* Search Box */}
          <div className="mt-8">
            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSearch={(q) => setSubmittedQuery(q)}
              activeCategory={activeCategory}
            />
          </div>

          {/* 4 Platform Flex Cards inside the Gradient */}
          <div className="mt-6 max-w-4xl mx-auto">
            <PlatformLegend />
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-20 flex-1 w-full">
        {/* Categories Pills */}
        <CategoryPills
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={(catId) => {
            setActiveCategory(catId);
          }}
        />

        {/* Filter & Sort Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6 bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="text-xs sm:text-sm font-semibold text-slate-700">
            Showing <strong className="text-slate-900">{products.length}</strong> items in{' '}
            <span className="text-purple-700">{selectedLocation?.name}</span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-medium flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5" /> Sort by:
            </span>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setSortBy('cheapest')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  sortBy === 'cheapest'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Lowest Price
              </button>
              <button
                onClick={() => setSortBy('savings')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  sortBy === 'savings'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Biggest Price Gap
              </button>
              <button
                onClick={() => setSortBy('name')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  sortBy === 'name'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Alphabetical
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin text-purple-600 mb-3" />
            <p className="text-sm font-medium">Scanning live dark stores...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-md mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-800 text-lg">No Products Found</h3>
            <p className="text-xs text-slate-500 mt-1">
              Try searching for common staples like "Milk", "Eggs", "Coke", "Chips", or choose another category.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSubmittedQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 px-4 py-2 bg-purple-600 text-white font-bold text-xs rounded-xl hover:bg-purple-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 mb-12">
            {products.map((product) => {
              const basketItem = basket.find((i) => i.productId === product.id);
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  basketItem={basketItem}
                  onAddToBasket={handleAddToBasket}
                  onUpdateQuantity={handleUpdateQuantity}
                  onOpenDetail={(prod) => setDetailProduct(prod)}
                />
              );
            })}
          </div>
        )}
      </main>

      {/* Floating Bottom Bar for Smart Basket (Mobile & Desktop) */}
      {basket.length > 0 && basketData && (
        <div className="fixed bottom-4 left-4 right-4 max-w-lg mx-auto z-40 animate-slideUp">
          <div 
            onClick={() => setIsBasketModalOpen(true)}
            className="bg-slate-900 text-white rounded-2xl p-3 sm:p-4 shadow-2xl border border-slate-700/80 cursor-pointer flex items-center justify-between hover:bg-slate-800 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white flex-shrink-0">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-sm">
                    {totalBasketCount} items in Basket
                  </span>
                  {basketData.winner && (
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950 text-[10px] font-black uppercase">
                      {basketData.winner.platformName.split(' ')[0]} Wins!
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-400">
                  {basketData.maxSavings > 0
                    ? `Save ₹${basketData.maxSavings} compared to highest app!`
                    : 'Tap to view complete checkout comparison'}
                </div>
              </div>
            </div>

            <button className="px-3.5 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1 hover:opacity-95">
              <span>Compare</span>
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        locations={locations}
        selectedLocation={selectedLocation}
        onSelectLocation={handleSelectLocation}
      />

      <SmartBasketModal
        isOpen={isBasketModalOpen}
        onClose={() => setIsBasketModalOpen(false)}
        basketData={basketData}
        onUpdateQuantity={handleUpdateQuantity}
        onClearBasket={handleClearBasket}
        onSelectPlatformSync={(platform) => setSyncPlatform(platform)}
        currentLocation={selectedLocation}
      />

      <ProductDetailModal
        product={detailProduct}
        onClose={() => setDetailProduct(null)}
        basketItem={basket.find((i) => i.productId === detailProduct?.id)}
        onAddToBasket={handleAddToBasket}
        onUpdateQuantity={handleUpdateQuantity}
        currentLocation={selectedLocation}
      />

      <CartSyncModal
        isOpen={syncPlatform !== null}
        onClose={() => setSyncPlatform(null)}
        platformSummary={syncPlatform}
        currentLocation={selectedLocation}
      />
    </div>
  );
}
