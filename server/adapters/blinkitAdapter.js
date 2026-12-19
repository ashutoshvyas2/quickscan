import { PLATFORMS } from '../services/catalogData.js';

export class BlinkitAdapter {
  constructor() {
    this.platform = PLATFORMS.blinkit;
  }

  // Generates pricing, stock, ETA for a given product and location
  getProductOffer(product, locationId = 'blr-koramangala') {
    const basePrice = product.basePrices?.blinkit || product.mrp;
    
    // Realistic deterministic location variance (e.g., Mumbai vs Bangalore promotions)
    const locHash = (locationId.charCodeAt(0) + locationId.charCodeAt(locationId.length - 1)) % 5;
    const priceVariance = (locHash === 1) ? -1 : (locHash === 3 ? 1 : 0);
    const price = Math.min(product.mrp, Math.max(1, basePrice + priceVariance));
    
    // Eta variance
    const etaMin = this.platform.minEtaMinutes + (locHash % 3);
    const etaMax = etaMin + 4;

    const discountPercentage = Math.round(((product.mrp - price) / product.mrp) * 100);
    const inStock = !(product.id.includes('banana') && locationId.includes('del-cp'));

    const cleanSlug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const storeUrl = `https://blinkit.com/prn/${cleanSlug}/prid/${product.id}`;
    const appIntentUrl = `blinkit://product?id=${product.id}&name=${encodeURIComponent(product.name)}`;

    return {
      platformId: 'blinkit',
      platformName: this.platform.name,
      tagline: this.platform.tagline,
      color: this.platform.color,
      textColor: this.platform.textColor,
      logoBadge: this.platform.logoBadge,
      price,
      mrp: product.mrp,
      savings: product.mrp - price,
      discountPercentage,
      eta: `${etaMin}-${etaMax} mins`,
      etaMinutes: etaMin,
      deliveryFee: this.platform.baseDeliveryFee,
      freeDeliveryThreshold: this.platform.deliveryFeeThreshold,
      handlingFee: this.platform.handlingFee,
      inStock,
      badge: discountPercentage >= 15 ? 'Super Saver' : 'Instant 10m',
      storeUrl,
      appIntentUrl
    };
  }
}
