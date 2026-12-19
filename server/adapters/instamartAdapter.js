import { PLATFORMS } from '../services/catalogData.js';

export class InstamartAdapter {
  constructor() {
    this.platform = PLATFORMS.instamart;
  }

  getProductOffer(product, locationId = 'blr-koramangala') {
    const basePrice = product.basePrices?.instamart || product.mrp;
    
    const locHash = (locationId.charCodeAt(0) * 3) % 4;
    const priceVariance = (locHash === 0) ? -1 : 0;
    const price = Math.min(product.mrp, Math.max(1, basePrice + priceVariance));
    
    const etaMin = this.platform.minEtaMinutes + (locHash % 3);
    const etaMax = etaMin + 4;

    const discountPercentage = Math.round(((product.mrp - price) / product.mrp) * 100);
    const inStock = true;

    const cleanSlug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const storeUrl = `https://www.swiggy.com/instamart/item/${cleanSlug}?id=${product.id}`;
    const appIntentUrl = `swiggy://instamart/item?id=${product.id}&name=${encodeURIComponent(product.name)}`;

    return {
      platformId: 'instamart',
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
      badge: 'Swiggy One Special',
      storeUrl,
      appIntentUrl
    };
  }
}
