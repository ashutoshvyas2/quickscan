import { PLATFORMS } from '../services/catalogData.js';

export class ZeptoAdapter {
  constructor() {
    this.platform = PLATFORMS.zepto;
  }

  getProductOffer(product, locationId = 'blr-koramangala') {
    const basePrice = product.basePrices?.zepto || product.mrp;
    
    // Realistic deterministic location variance
    const locHash = (locationId.charCodeAt(1) + locationId.length) % 5;
    const priceVariance = (locHash === 2) ? -2 : (locHash === 4 ? 1 : 0);
    const price = Math.min(product.mrp, Math.max(1, basePrice + priceVariance));
    
    // Zepto is notoriously fast (usually 7-10 mins)
    const etaMin = this.platform.minEtaMinutes + (locHash % 2);
    const etaMax = etaMin + 3;

    const discountPercentage = Math.round(((product.mrp - price) / product.mrp) * 100);
    const inStock = !(product.id.includes('straw') && locationId.includes('pun'));

    const cleanSlug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const storeUrl = `https://www.zeptonow.com/pn/${cleanSlug}/pvid/${product.id}`;
    const appIntentUrl = `zepto://product?id=${product.id}&name=${encodeURIComponent(product.name)}`;

    return {
      platformId: 'zepto',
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
      badge: 'Zepto Pass ₹0 Deliv',
      storeUrl,
      appIntentUrl
    };
  }
}
