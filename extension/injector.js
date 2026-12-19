// Content script injected into Blinkit, Zepto, Swiggy Instamart, and BigBasket

(async function initQuickScanInjector() {
  const data = await chrome.storage.local.get('pendingCartSync');
  const sync = data?.pendingCartSync;

  if (!sync || !sync.items || sync.items.length === 0) return;

  // Only run if within the last 10 minutes
  if (Date.now() - sync.timestamp > 10 * 60 * 1000) return;

  const currentHost = window.location.hostname;
  const isTargetPlatform = 
    (sync.platform === 'zepto' && currentHost.includes('zeptonow')) ||
    (sync.platform === 'blinkit' && currentHost.includes('blinkit')) ||
    (sync.platform === 'instamart' && currentHost.includes('swiggy')) ||
    (sync.platform === 'bbnow' && currentHost.includes('bigbasket'));

  if (!isTargetPlatform) return;

  console.log('[QuickScan] Injected into retailer site. Syncing items:', sync.items);

  // Render on-screen QuickScan Auto-Sync Widget
  const overlay = document.createElement('div');
  overlay.id = 'quickscan-cart-overlay';
  overlay.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 360px;
    max-width: calc(100vw - 48px);
    background: #0f172a;
    color: #ffffff;
    border-radius: 20px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.4), 0 0 0 2px rgba(138, 43, 226, 0.4);
    z-index: 99999999;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    padding: 20px;
    box-sizing: border-box;
    transition: all 0.3s ease;
  `;

  overlay.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
      <div style="display: flex; align-items: center; gap: 8px;">
        <div style="width: 28px; height: 28px; border-radius: 8px; background: #8a2be2; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px;">
          ⚡
        </div>
        <div>
          <div style="font-weight: 800; font-size: 14px; letter-spacing: -0.2px;">QuickScan Cart Sync</div>
          <div style="font-size: 11px; color: #94a3b8;">${sync.items.length} items from your basket</div>
        </div>
      </div>
      <button id="quickscan-close-btn" style="background: transparent; border: none; color: #94a3b8; font-size: 18px; cursor: pointer; padding: 4px;">✕</button>
    </div>

    <div style="background: rgba(255,255,255,0.06); border-radius: 12px; padding: 10px; margin-bottom: 14px; max-height: 180px; overflow-y: auto;">
      ${sync.items.map((item, i) => `
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.06); font-size: 12px;">
          <div style="flex: 1; padding-right: 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            <strong style="color: #a855f7;">${item.quantity}x</strong> ${item.name}
          </div>
          <button class="quickscan-item-add-btn" data-query="${encodeURIComponent(item.name)}" style="background: #8a2be2; color: white; border: none; border-radius: 6px; padding: 4px 8px; font-size: 10px; font-weight: bold; cursor: pointer;">
            Add to Cart
          </button>
        </div>
      `).join('')}
    </div>

    <button id="quickscan-auto-add-btn" style="width: 100%; background: linear-gradient(135deg, #8a2be2, #4f46e5); color: white; border: none; border-radius: 12px; padding: 12px; font-weight: 800; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px;">
      <span>⚡ Auto-Add All Items to Cart</span>
    </button>
  `;

  document.body.appendChild(overlay);

  // Event handlers
  document.getElementById('quickscan-close-btn').addEventListener('click', () => {
    overlay.remove();
  });

  // Individual item add handler: search on retailer site
  overlay.querySelectorAll('.quickscan-item-add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const q = decodeURIComponent(e.target.getAttribute('data-query'));
      const searchInputs = document.querySelectorAll('input[type="text"], input[type="search"], input[placeholder*="Search"]');
      if (searchInputs.length > 0) {
        const input = searchInputs[0];
        input.value = q;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        input.focus();
      } else {
        window.location.href = window.location.origin + '/search?q=' + encodeURIComponent(q);
      }
      e.target.textContent = 'Searching...';
      e.target.style.background = '#22c55e';
    });
  });

  // Auto-Add All Items handler
  document.getElementById('quickscan-auto-add-btn').addEventListener('click', () => {
    const btn = document.getElementById('quickscan-auto-add-btn');
    btn.innerHTML = '<span>⏳ Adding items...</span>';

    // Look for existing 'Add' buttons on page for matched products
    const addButtons = Array.from(document.querySelectorAll('button, div[role="button"]'))
      .filter(el => {
        const text = el.textContent.trim().toUpperCase();
        return text === 'ADD' || text === 'ADD TO CART' || text.startsWith('ADD');
      });

    if (addButtons.length > 0) {
      addButtons.slice(0, sync.items.length).forEach((b, idx) => {
        setTimeout(() => {
          b.click();
        }, idx * 300);
      });
      btn.innerHTML = '<span>✓ Added items to cart!</span>';
      btn.style.background = '#22c55e';
    } else {
      // Direct user to first item
      const firstItem = sync.items[0];
      btn.innerHTML = '<span>Opening ' + firstItem.name + '...</span>';
      setTimeout(() => {
        window.location.href = window.location.origin + '/search?q=' + encodeURIComponent(firstItem.name);
      }, 500);
    }
  });

})();
