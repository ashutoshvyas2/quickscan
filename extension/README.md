# QuickScan Cart Sync Chrome Extension (Optional Prototype) ⚡

> **Status:** Experimental local prototype (Manifest V3, unpacked developer build only — not published to the Chrome Web Store). Optional for running the QuickScan web app.

## Why is this extension needed?
Web browsers enforce a strict security rule called the **Same-Origin Policy (SOP)**. 
A website on `http://localhost:5173` (or `quickscan.in`) is **forbidden** by the browser from directly writing into the cart, cookies, or localStorage of third-party domains like `blinkit.com` or `zeptonow.com`. If any website could secretly modify your cart on other apps, malicious sites could buy things on your account!

Just like **Honey**, **BuyHatke**, and **CashKaro**, the correct and industry-standard way to automate cart synchronization is via a **Chrome Extension**.

---

## 🚀 How to Install in 15 Seconds (Developer Mode):

1. Open Google Chrome (or Edge/Brave).
2. Go to URL: `chrome://extensions`
3. Toggle ON **"Developer mode"** in the top-right corner.
4. Click **"Load unpacked"** in the top-left corner.
5. Select the `extension/` folder inside your cloned `quickscan` repository.
6. **Done!** QuickScan will now automatically show **"Extension Active ✓"** in the web app.

---

## 🛒 How It Works:
1. In QuickScan, add items to your Smart Basket.
2. Click **"Checkout on Zepto"** (or Blinkit, Swiggy Instamart, BB Now).
3. The QuickScan extension intercepts the cart, opens the store website, and injects the **QuickScan Auto-Add Assistant** right onto the store page to automatically add all items to your cart!
