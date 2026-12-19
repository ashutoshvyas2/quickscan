import { PRODUCTS_CATALOG, CATEGORIES, LOCATIONS } from './catalogData.js';
import { BlinkitAdapter } from '../adapters/blinkitAdapter.js';
import { ZeptoAdapter } from '../adapters/zeptoAdapter.js';
import { InstamartAdapter } from '../adapters/instamartAdapter.js';
import { BbNowAdapter } from '../adapters/bbNowAdapter.js';

export class AggregatorService {
  constructor() {
    this.adapters = {
      blinkit: new BlinkitAdapter(),
      zepto: new ZeptoAdapter(),
      instamart: new InstamartAdapter(),
      bbnow: new BbNowAdapter()
    };
  }

  // Get list of locations
  getLocations() {
    return LOCATIONS;
  }

  // Resolve location object by ID or custom pincode
  resolveLocation(locationId = 'blr-indiranagar') {
    const found = LOCATIONS.find(l => l.id === locationId || l.pincode === locationId);
    if (found) return found;

    // If it's a 6-digit pincode or custom-XXXXXX
    const pin = locationId.replace(/[^0-9]/g, '');
    if (pin.length === 6) {
      let city = 'India';
      let state = 'India';
      if (pin.startsWith('70') || pin.startsWith('71')) { city = 'Kolkata'; state = 'West Bengal'; }
      else if (pin.startsWith('60') || pin.startsWith('61')) { city = 'Chennai'; state = 'Tamil Nadu'; }
      else if (pin.startsWith('38') || pin.startsWith('39')) { city = 'Ahmedabad / Gujarat'; state = 'Gujarat'; }
      else if (pin.startsWith('11')) { city = 'Delhi-NCR'; state = 'Delhi'; }
      else if (pin.startsWith('12')) { city = 'Gurugram / Haryana'; state = 'Haryana'; }
      else if (pin.startsWith('20')) { city = 'Noida / UP'; state = 'Uttar Pradesh'; }
      else if (pin.startsWith('40')) { city = 'Mumbai'; state = 'Maharashtra'; }
      else if (pin.startsWith('41')) { city = 'Pune'; state = 'Maharashtra'; }
      else if (pin.startsWith('50')) { city = 'Hyderabad'; state = 'Telangana'; }
      else if (pin.startsWith('56')) { city = 'Bengaluru'; state = 'Karnataka'; }

      return {
        id: `pin-${pin}`,
        name: `Pincode ${pin} (${city})`,
        pincode: pin,
        city,
        state
      };
    }

    return LOCATIONS[0];
  }

  // Detect and reverse-geocode live GPS location
  async detectGpsLocation({ latitude, longitude }) {
    if (latitude == null || longitude == null) return LOCATIONS[0];

    // Attempt free Nominatim reverse geocoding with fast timeout
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`, {
        headers: { 'User-Agent': 'QuickScan/1.0' },
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const data = await res.json();
        const addr = data.address || {};
        const pinMatch = (addr.postcode || '').replace(/[^0-9]/g, '').slice(0, 6);
        const pincode = pinMatch.length === 6 ? pinMatch : '700126';
        const suburb = addr.suburb || addr.neighbourhood || addr.residential || addr.road || addr.village || 'Near You';
        const city = addr.city || addr.town || addr.county || 'Local Area';
        const state = addr.state || 'India';

        return {
          id: `gps-${pincode}`,
          name: `${suburb}, ${city}`,
          pincode,
          city,
          state,
          isGps: true,
          coords: { latitude, longitude }
        };
      }
    } catch {
      // Fall through to geometric distance matching
    }

    // Distance-based fallback to closest dark store hub
    const clusters = [
      { city: 'Kolkata', lat: 22.57, lng: 88.36, loc: LOCATIONS.find(l => l.city === 'Kolkata') },
      { city: 'Bengaluru', lat: 12.97, lng: 77.59, loc: LOCATIONS.find(l => l.city === 'Bengaluru') },
      { city: 'Mumbai', lat: 19.07, lng: 72.87, loc: LOCATIONS.find(l => l.city === 'Mumbai') },
      { city: 'Delhi-NCR', lat: 28.61, lng: 77.20, loc: LOCATIONS.find(l => l.city === 'Delhi-NCR') },
      { city: 'Chennai', lat: 13.08, lng: 80.27, loc: LOCATIONS.find(l => l.city === 'Chennai') },
      { city: 'Hyderabad', lat: 17.38, lng: 78.48, loc: LOCATIONS.find(l => l.city === 'Hyderabad') },
      { city: 'Ahmedabad', lat: 23.02, lng: 72.57, loc: LOCATIONS.find(l => l.city === 'Ahmedabad') },
      { city: 'Pune', lat: 18.52, lng: 73.85, loc: LOCATIONS.find(l => l.city === 'Pune') }
    ];

    let closest = clusters[0];
    let minDist = Infinity;
    for (const c of clusters) {
      const dist = Math.hypot(c.lat - latitude, c.lng - longitude);
      if (dist < minDist) {
        minDist = dist;
        closest = c;
      }
    }

    const baseLoc = closest.loc || LOCATIONS[0];
    return {
      ...baseLoc,
      name: `${baseLoc.name} (Live GPS)`,
      isGps: true,
      coords: { latitude, longitude }
    };
  }

  // Get categories
  getCategories() {
    return CATEGORIES;
  }

  // Compare a single product across all 4 platforms
  compareProduct(product, locationId = 'blr-koramangala') {
    const offers = Object.values(this.adapters).map(adapter => 
      adapter.getProductOffer(product, locationId)
    );

    // Filter in-stock offers for ranking
    const inStockOffers = offers.filter(o => o.inStock);
    const validOffers = inStockOffers.length > 0 ? inStockOffers : offers;

    // Find lowest price
    const minPrice = Math.min(...validOffers.map(o => o.price));
    // Find fastest delivery (min ETA)
    const minEtaMinutes = Math.min(...validOffers.map(o => o.etaMinutes));

    // Find highest price to show max savings
    const maxPrice = Math.max(...validOffers.map(o => o.price));
    const priceSpread = maxPrice - minPrice;

    // Mark badges
    const enrichedOffers = offers.map(o => ({
      ...o,
      isCheapest: o.price === minPrice && o.inStock,
      isFastest: o.etaMinutes === minEtaMinutes && o.inStock,
      savingsVsMax: maxPrice - o.price
    }));

    // Find the primary winner (cheapest among in-stock)
    const bestOffer = enrichedOffers.find(o => o.isCheapest) || enrichedOffers[0];
    const fastestOffer = enrichedOffers.find(o => o.isFastest) || enrichedOffers[0];

    return {
      id: product.id,
      name: product.name,
      brand: product.brand,
      unit: product.unit,
      category: product.category,
      mrp: product.mrp,
      image: product.image,
      lowestPrice: minPrice,
      highestPrice: maxPrice,
      maxPriceSpread: priceSpread,
      cheapestPlatform: bestOffer.platformName,
      cheapestPlatformId: bestOffer.platformId,
      fastestPlatform: fastestOffer.platformName,
      fastestPlatformId: fastestOffer.platformId,
      fastestEta: fastestOffer.eta,
      offers: enrichedOffers
    };
  }

  // Search products with query, category filter, and sorting
  searchProducts({ query = '', category = 'all', locationId = 'blr-koramangala', sortBy = 'cheapest' }) {
    let filtered = PRODUCTS_CATALOG;

    // Category filter
    if (category && category !== 'all') {
      filtered = filtered.filter(p => p.category === category);
    }

    // Keyword search
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      filtered = filtered.filter(p => {
        const matchName = p.name.toLowerCase().includes(q);
        const matchBrand = p.brand.toLowerCase().includes(q);
        const matchTags = p.tags && p.tags.some(t => t.toLowerCase().includes(q));
        return matchName || matchBrand || matchTags;
      });
    }

    // Compare each product across all stores
    const results = filtered.map(p => this.compareProduct(p, locationId));

    // Sort results
    if (sortBy === 'cheapest') {
      results.sort((a, b) => a.lowestPrice - b.lowestPrice);
    } else if (sortBy === 'savings') {
      results.sort((a, b) => b.maxPriceSpread - a.maxPriceSpread);
    } else if (sortBy === 'name') {
      results.sort((a, b) => a.name.localeCompare(b.name));
    }

    return results;
  }

  // Get a single product by ID
  getProductById(id, locationId = 'blr-koramangala') {
    const product = PRODUCTS_CATALOG.find(p => p.id === id);
    if (!product) return null;
    return this.compareProduct(product, locationId);
  }

  // Trending deals (items with biggest price difference or top discounts)
  getTrendingDeals(locationId = 'blr-koramangala') {
    const all = PRODUCTS_CATALOG.map(p => this.compareProduct(p, locationId));
    // Sort by maxPriceSpread descending
    return all.sort((a, b) => b.maxPriceSpread - a.maxPriceSpread).slice(0, 6);
  }
}
