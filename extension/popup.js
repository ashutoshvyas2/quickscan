document.addEventListener('DOMContentLoaded', async () => {
  const data = await chrome.storage.local.get('pendingCartSync');
  const sync = data?.pendingCartSync;

  const desc = document.getElementById('sync-desc');
  if (sync && sync.items && sync.items.length > 0) {
    desc.innerHTML = `Last sync: <strong>${sync.items.length} items</strong> prepared for <strong>${sync.platform.toUpperCase()}</strong>`;
  }

  document.getElementById('open-quickscan-btn').addEventListener('click', () => {
    chrome.tabs.create({ url: 'https://quickscan-o580.onrender.com/' });
  });
});
