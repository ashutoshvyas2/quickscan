// Bridge script running on QuickScan web app (Render & localhost)
console.log('⚡ QuickScan Chrome Extension Bridge Active');

// Announce presence to the web page
window.postMessage({ type: 'QUICKSCAN_EXTENSION_INSTALLED', version: '1.0.0' }, '*');

// Respond to ping checks
window.addEventListener('message', (event) => {
  if (event.source !== window) return;

  if (event.data?.type === 'QUICKSCAN_PING') {
    window.postMessage({ type: 'QUICKSCAN_PONG', installed: true }, '*');
  }

  if (event.data?.type === 'QUICKSCAN_TRIGGER_CART_SYNC') {
    const { platform, items, location } = event.data;
    console.log(`[QuickScan] Received Cart Sync request for ${platform}:`, items);

    chrome.runtime.sendMessage({
      type: 'START_CART_SYNC',
      platform,
      items,
      location
    }, (response) => {
      window.postMessage({
        type: 'QUICKSCAN_SYNC_STARTED',
        platform,
        success: response?.success
      }, '*');
    });
  }
});
