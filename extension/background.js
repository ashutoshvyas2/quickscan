// Background Service Worker for QuickScan Cart Sync

const STORE_URLS = {
  zepto: 'https://www.zeptonow.com',
  blinkit: 'https://blinkit.com',
  instamart: 'https://www.swiggy.com/instamart',
  bbnow: 'https://www.bigbasket.com'
};

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'START_CART_SYNC') {
    const { platform, items, location } = message;

    // Save items to storage so injector.js can pick it up on the target site
    chrome.storage.local.set({
      pendingCartSync: {
        platform,
        items,
        location,
        timestamp: Date.now(),
        status: 'pending'
      }
    }, async () => {
      const targetUrl = STORE_URLS[platform] || 'https://www.zeptonow.com';
      
      // Open the store website
      const tab = await chrome.tabs.create({ url: targetUrl, active: true });
      sendResponse({ success: true, tabId: tab.id });
    });

    return true; // Keep message channel open for async response
  }
});
