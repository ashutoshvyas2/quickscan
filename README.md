# QuickScan ⚡
> **Price Scanner for Quick Commerce**: Real-time price, speed, and basket comparison across **Blinkit**, **Zepto**, **Swiggy Instamart**, and **BigBasket BB Now**.

---

## 🌟 What is QuickScan?

QuickScan is an intelligent price comparison engine for 10-minute grocery and essentials delivery apps. 
Similar to how a flight price scanner finds the cheapest flight across airlines and redirects you to book, **QuickScan**:
1. Compares live prices across **Blinkit**, **Zepto**, **Swiggy Instamart**, and **BB Now**.
2. Accounts for **Dark-Store Location & Pincodes** (Bengaluru, Mumbai, Delhi, Hyderabad, Pune).
3. Compares **Delivery ETAs** (e.g. Zepto 9 mins vs Blinkit 12 mins).
4. **Smart Multi-Item Basket Comparison**: Calculates the exact total checkout cost (Groceries + Delivery Fee + Platform/Handling charges) for an entire grocery cart, highlighting the overall cheapest platform.
5. Provides **1-Tap Direct Ordering** links to buy directly from the cheapest store.

---

## 🚀 Architecture Overview

```
                          [User Web & Mobile UI]
                       (React 18 + Vite + Tailwind)
                                   |
                     Pincode, Search, Basket Items
                                   v
                      [QuickScan API Service]
                        (Node.js + Express)
                                   |
         +-------------------------+-------------------------+
         |                         |                         |
         v                         v                         v
  [Blinkit Adapter]         [Zepto Adapter]        [Instamart Adapter]
   - Base Price              - Base Price            - Base Price
   - Deliv Fee (>₹249 free)  - Deliv Fee (>₹199 free)- Deliv Fee (>₹299 free)
   - ETA: 10-14 mins         - ETA: 8-11 mins        - ETA: 12-16 mins
         |                         |                         |
         +-------------------------+-------------------------+
                                   |
                                   v
                   [Aggregator & Basket Service]
                   - Identifies Lowest Price Offer
                   - Identifies Fastest Delivery
                   - Computes Net Cart Savings
                   - Formats Outbound Deep Links
```

---

## 🛠️ How to Run Locally

### 1. Prerequisites
- Node.js (v18+)
- npm

### 2. Start the Backend API (Port 5001)
```bash
cd server
npm install
node server.js
```
The API will be live at `http://localhost:5001`.

### 3. Start the Frontend App (Port 5173)
```bash
cd ../client
npm install
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 📱 Core Features

### 1. Location Selector
Quick-commerce inventory and pricing depend on local dark stores. Users can select from major hubs (Koramangala, Indiranagar, Andheri, Bandra, South Extension, Connaught Place, Hitec City, Kothrud) or search by pincode.

### 2. Real-Time 4-Store Comparison Grid
Every product card shows:
- Lowest price highlight badge
- Side-by-side prices across Blinkit, Zepto, Instamart, and BB Now
- Delivery ETA for each app
- Direct "Order on [Store]" deep link button

### 3. Smart Multi-Item Basket Comparison
Add items (e.g., 2x Amul Milk, 1x Eggs, 2x Coke Zero) to the Smart Basket:
- Computes grocery subtotal
- Dynamically calculates delivery fee (detects if your cart crossed the free delivery threshold for each store)
- Adds platform handling fee
- Highlights the winning store with a banner ("🏆 Zepto is ₹23 cheaper!")
- 1-click checkout button
