import { PLATFORMS } from '../services/catalogData.js';

export class BbNowAdapter {
  constructor() {
    this.platform = PLATFORMS.bbnow;
  }

  getProductOffer(product, locationId = 'blr-koramangala') {
    const basePrice = product.basePrices?.bbnow || product.mrp;
    
    const locHash = (locationId.charCodeAt(2) || 4) % 3;
    const priceVariance = (locHash === 0) ? -1 : 0;
    const price = Math.min(product.mrp, Math.max(1, basePrice + priceVariance));
    
    const etaMin = this.platform.minEtaMinutes + (locHash * 2);
    const etaMax = etaMin + 8;

    const discountPercentage = Math.round(((product.mrp - price) / product.mrp) * 100);
    const inStock = true;

    const cleanSlug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const storeUrl = `https://www.bigbasket.com/pd/${product.id}/${cleanSlug}/`;
    const appIntentUrl = `bigbasket://product?id=${product.id}&name=${encodeURIComponent(product.name)}`;

    return {
      platformId: 'bbnow',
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
      badge: 'BB Star Extra 5%',
      storeUrl,
      appIntentUrl
    };
  }
}
