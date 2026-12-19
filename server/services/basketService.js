import { PRODUCTS_CATALOG, PLATFORMS } from './catalogData.js';
import { BlinkitAdapter } from '../adapters/blinkitAdapter.js';
import { ZeptoAdapter } from '../adapters/zeptoAdapter.js';
import { InstamartAdapter } from '../adapters/instamartAdapter.js';
import { BbNowAdapter } from '../adapters/bbNowAdapter.js';

export class BasketService {
  constructor() {
    this.adapters = {
      blinkit: new BlinkitAdapter(),
      zepto: new ZeptoAdapter(),
      instamart: new InstamartAdapter(),
      bbnow: new BbNowAdapter()
    };
  }

  // Compare entire basket across all 4 platforms
  compareBasket(items = [], locationId = 'blr-koramangala') {
    if (!items || items.length === 0) {
      return {
        itemCount: 0,
        platforms: [],
        winner: null
      };
    }

    // Resolve products and quantities
    const resolvedItems = items.map(item => {
      const product = PRODUCTS_CATALOG.find(p => p.id === item.productId);
      return {
        product,
        quantity: Math.max(1, parseInt(item.quantity || 1, 10))
      };
    }).filter(i => i.product != null);

    const platformKeys = Object.keys(this.adapters);

    // Calculate totals per platform
    const platformSummaries = platformKeys.map(key => {
      const adapter = this.adapters[key];
      const platformInfo = PLATFORMS[key];
      
      let itemsSubtotal = 0;
      let mrpTotal = 0;
      let allInStock = true;
      let maxEtaMin = 0;

      const itemBreakdown = resolvedItems.map(({ product, quantity }) => {
        const offer = adapter.getProductOffer(product, locationId);
        if (!offer.inStock) allInStock = false;
        if (offer.etaMinutes > maxEtaMin) maxEtaMin = offer.etaMinutes;

        const lineItemPrice = offer.price * quantity;
        const lineItemMrp = product.mrp * quantity;
        itemsSubtotal += lineItemPrice;
        mrpTotal += lineItemMrp;

        const cleanSlug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        return {
          productId: product.id,
          name: product.name,
          unit: product.unit,
          image: product.image,
          quantity,
          unitPrice: offer.price,
          unitMrp: product.mrp,
          lineTotal: lineItemPrice,
          inStock: offer.inStock,
          storeProductUrl: offer.storeUrl,
          storeSearchUrl: `${platformInfo.webBaseUrl}/search?q=${encodeURIComponent(product.name)}`,
          appIntentUrl: offer.appIntentUrl
        };
      });

      // Delivery fee threshold logic
      const isEligibleForFreeDelivery = itemsSubtotal >= platformInfo.deliveryFeeThreshold;
      const deliveryFee = isEligibleForFreeDelivery ? 0 : platformInfo.baseDeliveryFee;
      const handlingFee = platformInfo.handlingFee;
      const finalTotal = itemsSubtotal + deliveryFee + handlingFee;
      const amountNeededForFreeDelivery = isEligibleForFreeDelivery 
        ? 0 
        : (platformInfo.deliveryFeeThreshold - itemsSubtotal);

      // Dedicated cart URLs for each platform
      const cartUrls = {
        blinkit: 'https://blinkit.com/cart',
        zepto: 'https://www.zeptonow.com/cart',
        instamart: 'https://www.swiggy.com/instamart/cart',
        bbnow: 'https://www.bigbasket.com/basket/'
      };

      const mobileSchemes = {
        blinkit: 'blinkit://cart',
        zepto: 'zepto://cart',
        instamart: 'swiggy://instamart/cart',
        bbnow: 'bigbasket://basket'
      };

      return {
        platformId: key,
        platformName: platformInfo.name,
        color: platformInfo.color,
        textColor: platformInfo.textColor,
        logoBadge: platformInfo.logoBadge,
        tagline: platformInfo.tagline,
        itemsSubtotal,
        mrpTotal,
        discountOnMrp: mrpTotal - itemsSubtotal,
        deliveryFee,
        isFreeDelivery: isEligibleForFreeDelivery,
        freeDeliveryThreshold: platformInfo.deliveryFeeThreshold,
        amountNeededForFreeDelivery,
        handlingFee,
        finalTotal,
        eta: `${maxEtaMin}-${maxEtaMin + 4} mins`,
        allInStock,
        checkoutUrl: cartUrls[key] || platformInfo.webBaseUrl,
        mobileSchemeUrl: mobileSchemes[key],
        items: itemBreakdown,
        cartSync: {
          platformId: key,
          platformName: platformInfo.name,
          checkoutUrl: cartUrls[key] || platformInfo.webBaseUrl,
          itemCount: resolvedItems.reduce((acc, curr) => acc + curr.quantity, 0),
          items: itemBreakdown
        }
      };
    });

    // Rank platforms by final checkout total
    const sortedByPrice = [...platformSummaries].sort((a, b) => a.finalTotal - b.finalTotal);
    const cheapest = sortedByPrice[0];
    const mostExpensive = sortedByPrice[sortedByPrice.length - 1];
    const maxSavings = mostExpensive.finalTotal - cheapest.finalTotal;

    // Rank platforms by ETA
    const sortedBySpeed = [...platformSummaries].sort((a, b) => {
      const etaA = parseInt(a.eta.split('-')[0], 10);
      const etaB = parseInt(b.eta.split('-')[0], 10);
      return etaA - etaB;
    });
    const fastest = sortedBySpeed[0];

    // Enrich platforms with tags
    const enrichedPlatforms = platformSummaries.map(p => ({
      ...p,
      isCheapest: p.platformId === cheapest.platformId,
      isFastest: p.platformId === fastest.platformId,
      savingsComparedToHighest: mostExpensive.finalTotal - p.finalTotal
    }));

    return {
      itemCount: resolvedItems.reduce((acc, curr) => acc + curr.quantity, 0),
      uniqueItemCount: resolvedItems.length,
      winner: cheapest,
      fastestWinner: fastest,
      maxSavings,
      platforms: enrichedPlatforms
    };
  }
}
