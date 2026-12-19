// Mock catalog and location configuration for Quick-Commerce comparison
export const LOCATIONS = [
  {
    "id": "blr-koramangala",
    "name": "Koramangala, Bengaluru",
    "pincode": "560034",
    "city": "Bengaluru",
    "state": "Karnataka"
  },
  {
    "id": "blr-indiranagar",
    "name": "Indiranagar, Bengaluru",
    "pincode": "560038",
    "city": "Bengaluru",
    "state": "Karnataka"
  },
  {
    "id": "blr-whitefield",
    "name": "Whitefield, Bengaluru",
    "pincode": "560066",
    "city": "Bengaluru",
    "state": "Karnataka"
  },
  {
    "id": "blr-hsr",
    "name": "HSR Layout, Bengaluru",
    "pincode": "560102",
    "city": "Bengaluru",
    "state": "Karnataka"
  },
  {
    "id": "kol-rajarhat",
    "name": "Rajarhat / New Town, Kolkata",
    "pincode": "700126",
    "city": "Kolkata",
    "state": "West Bengal"
  },
  {
    "id": "kol-saltlake",
    "name": "Salt Lake Sector V, Kolkata",
    "pincode": "700091",
    "city": "Kolkata",
    "state": "West Bengal"
  },
  {
    "id": "kol-parkstreet",
    "name": "Park Street, Kolkata",
    "pincode": "700016",
    "city": "Kolkata",
    "state": "West Bengal"
  },
  {
    "id": "kol-ballygunge",
    "name": "Ballygunge, South Kolkata",
    "pincode": "700019",
    "city": "Kolkata",
    "state": "West Bengal"
  },
  {
    "id": "chn-tnagar",
    "name": "T. Nagar, Chennai",
    "pincode": "600017",
    "city": "Chennai",
    "state": "Tamil Nadu"
  },
  {
    "id": "chn-annanagar",
    "name": "Anna Nagar, Chennai",
    "pincode": "600040",
    "city": "Chennai",
    "state": "Tamil Nadu"
  },
  {
    "id": "chn-adyar",
    "name": "Adyar, Chennai",
    "pincode": "600020",
    "city": "Chennai",
    "state": "Tamil Nadu"
  },
  {
    "id": "chn-velachery",
    "name": "Velachery, Chennai",
    "pincode": "600042",
    "city": "Chennai",
    "state": "Tamil Nadu"
  },
  {
    "id": "amd-navrangpura",
    "name": "Navrangpura, Ahmedabad",
    "pincode": "380009",
    "city": "Ahmedabad",
    "state": "Gujarat"
  },
  {
    "id": "amd-bodakdev",
    "name": "Bodakdev, Ahmedabad",
    "pincode": "380054",
    "city": "Ahmedabad",
    "state": "Gujarat"
  },
  {
    "id": "amd-satellite",
    "name": "Satellite, Ahmedabad",
    "pincode": "380015",
    "city": "Ahmedabad",
    "state": "Gujarat"
  },
  {
    "id": "bom-andheri",
    "name": "Andheri West, Mumbai",
    "pincode": "400053",
    "city": "Mumbai",
    "state": "Maharashtra"
  },
  {
    "id": "bom-bandra",
    "name": "Bandra West, Mumbai",
    "pincode": "400050",
    "city": "Mumbai",
    "state": "Maharashtra"
  },
  {
    "id": "bom-powai",
    "name": "Powai, Mumbai",
    "pincode": "400076",
    "city": "Mumbai",
    "state": "Maharashtra"
  },
  {
    "id": "del-southex",
    "name": "South Extension, New Delhi",
    "pincode": "110049",
    "city": "Delhi-NCR",
    "state": "Delhi"
  },
  {
    "id": "del-cp",
    "name": "Connaught Place, New Delhi",
    "pincode": "110001",
    "city": "Delhi-NCR",
    "state": "Delhi"
  },
  {
    "id": "del-gurugram",
    "name": "DLF Phase 5, Gurugram",
    "pincode": "122002",
    "city": "Delhi-NCR",
    "state": "Haryana"
  },
  {
    "id": "del-noida",
    "name": "Sector 62, Noida",
    "pincode": "201301",
    "city": "Delhi-NCR",
    "state": "Uttar Pradesh"
  },
  {
    "id": "hyd-hiteccity",
    "name": "Hitec City, Hyderabad",
    "pincode": "500081",
    "city": "Hyderabad",
    "state": "Telangana"
  },
  {
    "id": "pun-kothrud",
    "name": "Kothrud, Pune",
    "pincode": "411038",
    "city": "Pune",
    "state": "Maharashtra"
  }
];

export const PLATFORMS = {
  "blinkit": {
    "id": "blinkit",
    "name": "Blinkit",
    "tagline": "India's Last Minute App",
    "color": "#F7CB15",
    "textColor": "#1A1A1A",
    "logoBadge": "🟡 Blinkit",
    "deliveryFeeThreshold": 249,
    "baseDeliveryFee": 16,
    "handlingFee": 4,
    "minEtaMinutes": 10,
    "maxEtaMinutes": 14,
    "webBaseUrl": "https://blinkit.com"
  },
  "zepto": {
    "id": "zepto",
    "name": "Zepto",
    "tagline": "10-Minute Grocery Delivery",
    "color": "#8A2BE2",
    "textColor": "#FFFFFF",
    "logoBadge": "🟣 Zepto",
    "deliveryFeeThreshold": 199,
    "baseDeliveryFee": 15,
    "handlingFee": 5,
    "minEtaMinutes": 8,
    "maxEtaMinutes": 11,
    "webBaseUrl": "https://www.zeptonow.com"
  },
  "instamart": {
    "id": "instamart",
    "name": "Swiggy Instamart",
    "tagline": "Groceries in minutes",
    "color": "#FC8019",
    "textColor": "#FFFFFF",
    "logoBadge": "🟠 Instamart",
    "deliveryFeeThreshold": 299,
    "baseDeliveryFee": 20,
    "handlingFee": 6,
    "minEtaMinutes": 12,
    "maxEtaMinutes": 16,
    "webBaseUrl": "https://www.swiggy.com/instamart"
  },
  "bbnow": {
    "id": "bbnow",
    "name": "BB Now (BigBasket)",
    "tagline": "15-30 Minute Delivery",
    "color": "#84C225",
    "textColor": "#FFFFFF",
    "logoBadge": "🟢 BB Now",
    "deliveryFeeThreshold": 199,
    "baseDeliveryFee": 15,
    "handlingFee": 3,
    "minEtaMinutes": 15,
    "maxEtaMinutes": 25,
    "webBaseUrl": "https://www.bigbasket.com"
  }
};

export const CATEGORIES = [
  {
    "id": "all",
    "name": "All Essentials",
    "icon": "Sparkles"
  },
  {
    "id": "dairy-breakfast",
    "name": "Dairy & Breakfast",
    "icon": "Milk"
  },
  {
    "id": "fresh-produce",
    "name": "Fresh Fruits & Veggies",
    "icon": "Apple"
  },
  {
    "id": "snacks-munchies",
    "name": "Snacks & Munchies",
    "icon": "Cookie"
  },
  {
    "id": "beverages",
    "name": "Cold Drinks & Juices",
    "icon": "Coffee"
  },
  {
    "id": "chocolates-sweets",
    "name": "Chocolates & Sweets",
    "icon": "Candy"
  },
  {
    "id": "biscuits-bakery",
    "name": "Biscuits & Bakery",
    "icon": "Cookie"
  },
  {
    "id": "instant-food",
    "name": "Instant Food & Cereals",
    "icon": "Utensils"
  },
  {
    "id": "staples",
    "name": "Atta, Rice, Dals & Oils",
    "icon": "Package"
  },
  {
    "id": "tea-coffee",
    "name": "Tea, Coffee & Drinks",
    "icon": "Coffee"
  },
  {
    "id": "personal-home",
    "name": "Personal & Home Care",
    "icon": "ShieldCheck"
  },
  {
    "id": "pharma-medicines",
    "name": "Medicines & Wellness",
    "icon": "Pill"
  }
];

export const PRODUCTS_CATALOG = [
  {
    "id": "amul-taaza-toned-milk-500ml",
    "name": "Amul Taaza Fresh Toned Milk",
    "brand": "Amul",
    "unit": "500 ml",
    "category": "dairy-breakfast",
    "mrp": 28,
    "tags": [
      "milk",
      "taaza",
      "amul",
      "doodh",
      "dairy",
      "toned milk",
      "breakfast"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40090894_9-amul-taaza.jpg",
    "basePrices": {
      "blinkit": 28,
      "zepto": 27,
      "instamart": 28,
      "bbnow": 27
    }
  },
  {
    "id": "amul-gold-full-cream-milk-1l",
    "name": "Amul Gold Full Cream Fresh Milk",
    "brand": "Amul",
    "unit": "1 L",
    "category": "dairy-breakfast",
    "mrp": 70,
    "tags": [
      "milk",
      "gold",
      "amul gold",
      "full cream",
      "doodh",
      "dairy"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40175764_8-amul-amul-gold.jpg",
    "basePrices": {
      "blinkit": 70,
      "zepto": 69,
      "instamart": 70,
      "bbnow": 68
    }
  },
  {
    "id": "amul-butter-pasteurised-500g",
    "name": "Amul Pasteurised Salted Butter",
    "brand": "Amul",
    "unit": "500 g",
    "category": "dairy-breakfast",
    "mrp": 275,
    "tags": [
      "butter",
      "amul butter",
      "makhan",
      "dairy",
      "breakfast"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/104864_8-amul-butter-pasteurised.jpg",
    "basePrices": {
      "blinkit": 265,
      "zepto": 260,
      "instamart": 268,
      "bbnow": 262
    }
  },
  {
    "id": "amul-masti-dahi-400g",
    "name": "Amul Masti Spiced Fresh Curd Cup",
    "brand": "Amul",
    "unit": "400 g Cup",
    "category": "dairy-breakfast",
    "mrp": 35,
    "tags": [
      "dahi",
      "curd",
      "amul dahi",
      "masti",
      "yogurt",
      "dairy"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/30000356_4-amul-masti-dahi.jpg",
    "basePrices": {
      "blinkit": 35,
      "zepto": 34,
      "instamart": 35,
      "bbnow": 33
    }
  },
  {
    "id": "amul-malai-fresh-paneer-200g",
    "name": "Amul Fresh Malai Paneer",
    "brand": "Amul",
    "unit": "200 g Pouch",
    "category": "dairy-breakfast",
    "mrp": 95,
    "tags": [
      "paneer",
      "cottage cheese",
      "amul paneer",
      "malai paneer",
      "dairy"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40096747_11-amul-malai-fresh-paneer.jpg",
    "basePrices": {
      "blinkit": 92,
      "zepto": 89,
      "instamart": 94,
      "bbnow": 90
    }
  },
  {
    "id": "amul-cheese-slices-200g",
    "name": "Amul Processed Cheese Slices",
    "brand": "Amul",
    "unit": "200 g (10 Slices)",
    "category": "dairy-breakfast",
    "mrp": 145,
    "tags": [
      "cheese",
      "cheese slices",
      "amul cheese",
      "sandwich",
      "dairy"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/1225029_1-amul-cheese-slices-rich-in-protein-wholesome-no-added-sugar.jpg",
    "basePrices": {
      "blinkit": 139,
      "zepto": 135,
      "instamart": 142,
      "bbnow": 136
    }
  },
  {
    "id": "amul-pure-ghee-1l",
    "name": "Amul Pure Ghee Pouch",
    "brand": "Amul",
    "unit": "1 L Pouch",
    "category": "dairy-breakfast",
    "mrp": 650,
    "tags": [
      "ghee",
      "amul ghee",
      "clarified butter",
      "desi ghee",
      "dairy"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/214784_5-amul-amul-pure-ghee-1-l.jpg",
    "basePrices": {
      "blinkit": 615,
      "zepto": 599,
      "instamart": 625,
      "bbnow": 605
    }
  },
  {
    "id": "britannia-100-whole-wheat-bread-400g",
    "name": "Britannia 100% Whole Wheat Bread",
    "brand": "Britannia",
    "unit": "400 g",
    "category": "dairy-breakfast",
    "mrp": 55,
    "tags": [
      "bread",
      "brown bread",
      "whole wheat",
      "toast",
      "breakfast"
    ],
    "image": "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/NI_CATALOG/IMAGES/CIW/2024/11/19/2cbab5f9-32f2-47e8-b825-50d10f256871_74627_1.png",
    "basePrices": {
      "blinkit": 52,
      "zepto": 50,
      "instamart": 55,
      "bbnow": 50
    }
  },
  {
    "id": "britannia-milk-bread-400g",
    "name": "Britannia Classic White Milk Bread",
    "brand": "Britannia",
    "unit": "400 g",
    "category": "dairy-breakfast",
    "mrp": 50,
    "tags": [
      "bread",
      "milk bread",
      "white bread",
      "sandwich",
      "breakfast"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/20000005_7-britannia-milk-bread.jpg",
    "basePrices": {
      "blinkit": 48,
      "zepto": 46,
      "instamart": 50,
      "bbnow": 47
    }
  },
  {
    "id": "farm-fresh-white-eggs-6pcs",
    "name": "Farm Fresh High Protein White Eggs",
    "brand": "Farm Fresh",
    "unit": "6 pcs Pack",
    "category": "dairy-breakfast",
    "mrp": 58,
    "tags": [
      "eggs",
      "anda",
      "protein",
      "breakfast",
      "poultry"
    ],
    "image": "https://cdn.grofers.com/app/assets/products/sliding_images/jpeg/6e68866b-5ae6-417e-ab35-5f7001c84e62.jpg?ts=1724674233",
    "basePrices": {
      "blinkit": 52,
      "zepto": 49,
      "instamart": 54,
      "bbnow": 50
    }
  },
  {
    "id": "epigamia-greek-yogurt-strawberry-90g",
    "name": "Epigamia Artisanal Greek Yogurt Strawberry",
    "brand": "Epigamia",
    "unit": "90 g Cup",
    "category": "dairy-breakfast",
    "mrp": 50,
    "tags": [
      "yogurt",
      "greek yogurt",
      "strawberry",
      "epigamia",
      "healthy snack"
    ],
    "image": "https://m.media-amazon.com/images/I/716VXSLrLtL._SX522_.jpg",
    "basePrices": {
      "blinkit": 47,
      "zepto": 45,
      "instamart": 50,
      "bbnow": 46
    }
  },
  {
    "id": "nutella-hazelnut-cocoa-spread-350g",
    "name": "Nutella Hazelnut Spread with Cocoa",
    "brand": "Ferrero Nutella",
    "unit": "350 g Jar",
    "category": "dairy-breakfast",
    "mrp": 410,
    "tags": [
      "nutella",
      "chocolate spread",
      "hazelnut",
      "ferrero",
      "breakfast"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40094923_17-nutella-hazelnut-spread-with-cocoa.jpg",
    "basePrices": {
      "blinkit": 375,
      "zepto": 369,
      "instamart": 389,
      "bbnow": 370
    }
  },
  {
    "id": "fresh-hybrid-tomato-500g",
    "name": "Fresh Hybrid Tomato (Tamatar)",
    "brand": "Fresho",
    "unit": "500 g",
    "category": "fresh-produce",
    "mrp": 32,
    "tags": [
      "tomato",
      "tamatar",
      "vegetables",
      "fresh",
      "salads",
      "sabzi"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000201_17-fresho-tomato-hybrid.jpg",
    "basePrices": {
      "blinkit": 24,
      "zepto": 22,
      "instamart": 26,
      "bbnow": 23
    }
  },
  {
    "id": "fresh-onion-pyaz-1kg",
    "name": "Fresh Red Onion (Pyaz)",
    "brand": "Fresho",
    "unit": "1 kg",
    "category": "fresh-produce",
    "mrp": 45,
    "tags": [
      "onion",
      "pyaz",
      "kanda",
      "vegetables",
      "fresh",
      "cooking"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000148_34-fresho-onion.jpg",
    "basePrices": {
      "blinkit": 36,
      "zepto": 34,
      "instamart": 38,
      "bbnow": 35
    }
  },
  {
    "id": "fresh-potato-aloo-1kg",
    "name": "Fresh Golden Potato (Aloo)",
    "brand": "Fresho",
    "unit": "1 kg",
    "category": "fresh-produce",
    "mrp": 40,
    "tags": [
      "potato",
      "aloo",
      "batata",
      "vegetables",
      "fresh",
      "staple"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000159_29-fresho-potato.jpg",
    "basePrices": {
      "blinkit": 32,
      "zepto": 29,
      "instamart": 34,
      "bbnow": 30
    }
  },
  {
    "id": "fresh-coriander-leaves-kothmir-100g",
    "name": "Fresh Green Coriander Leaves (Dhaniya)",
    "brand": "Fresho",
    "unit": "100 g Bunch",
    "category": "fresh-produce",
    "mrp": 18,
    "tags": [
      "coriander",
      "dhaniya",
      "kothmir",
      "herbs",
      "fresh",
      "garnishing"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000098_13-fresho-coriander-leaves.jpg",
    "basePrices": {
      "blinkit": 14,
      "zepto": 12,
      "instamart": 15,
      "bbnow": 13
    }
  },
  {
    "id": "robusta-banana-pack-of-6",
    "name": "Fresh Robusta Ripe Bananas",
    "brand": "Fresho",
    "unit": "6 pcs Pack",
    "category": "fresh-produce",
    "mrp": 48,
    "tags": [
      "banana",
      "kela",
      "fruits",
      "fresh",
      "potassium",
      "energy"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000031_22-fresho-banana-yelakki.jpg",
    "basePrices": {
      "blinkit": 39,
      "zepto": 36,
      "instamart": 42,
      "bbnow": 38
    }
  },
  {
    "id": "fresh-shimla-apple-4pcs",
    "name": "Fresh Crisp Shimla Apple",
    "brand": "Fresho",
    "unit": "4 pcs (approx 500-600g)",
    "category": "fresh-produce",
    "mrp": 140,
    "tags": [
      "apple",
      "seb",
      "shimla apple",
      "fruits",
      "fresh",
      "healthy"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40033819_36-fresho-apple-shimla.jpg",
    "basePrices": {
      "blinkit": 119,
      "zepto": 115,
      "instamart": 125,
      "bbnow": 118
    }
  },
  {
    "id": "fresh-green-lemon-4pcs",
    "name": "Fresh Juicy Green Lemon (Nimbu)",
    "brand": "Fresho",
    "unit": "4 pcs",
    "category": "fresh-produce",
    "mrp": 25,
    "tags": [
      "lemon",
      "nimbu",
      "citrus",
      "fresh",
      "salad"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000126_18-fresho-lemon.jpg",
    "basePrices": {
      "blinkit": 18,
      "zepto": 16,
      "instamart": 20,
      "bbnow": 17
    }
  },
  {
    "id": "fresh-ginger-adrak-100g",
    "name": "Fresh Organic Ginger (Adrak)",
    "brand": "Fresho",
    "unit": "100 g",
    "category": "fresh-produce",
    "mrp": 22,
    "tags": [
      "ginger",
      "adrak",
      "chai",
      "cooking",
      "fresh"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000119_20-fresho-ginger.jpg",
    "basePrices": {
      "blinkit": 17,
      "zepto": 15,
      "instamart": 18,
      "bbnow": 16
    }
  },
  {
    "id": "fresh-garlic-lahsun-200g",
    "name": "Fresh Whole Garlic Bulbs (Lahsun)",
    "brand": "Fresho",
    "unit": "200 g",
    "category": "fresh-produce",
    "mrp": 55,
    "tags": [
      "garlic",
      "lahsun",
      "flavor",
      "fresh",
      "spices"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000115_17-fresho-garlic.jpg",
    "basePrices": {
      "blinkit": 45,
      "zepto": 42,
      "instamart": 48,
      "bbnow": 44
    }
  },
  {
    "id": "fresh-green-chilli-100g",
    "name": "Fresh Hot Green Chilli (Hari Mirch)",
    "brand": "Fresho",
    "unit": "100 g",
    "category": "fresh-produce",
    "mrp": 18,
    "tags": [
      "chilli",
      "green chilli",
      "hari mirch",
      "spicy",
      "fresh"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000081_25-fresho-chilli-green-long-medium.jpg",
    "basePrices": {
      "blinkit": 13,
      "zepto": 11,
      "instamart": 14,
      "bbnow": 12
    }
  },
  {
    "id": "fresh-cauliflower-1pc",
    "name": "Fresh White Cauliflower (Gobhi)",
    "brand": "Fresho",
    "unit": "1 pc (approx 400-600g)",
    "category": "fresh-produce",
    "mrp": 45,
    "tags": [
      "cauliflower",
      "phool gobhi",
      "gobhi",
      "vegetables",
      "fresh"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000074_21-fresho-cauliflower.jpg",
    "basePrices": {
      "blinkit": 35,
      "zepto": 32,
      "instamart": 38,
      "bbnow": 34
    }
  },
  {
    "id": "fresh-carrot-orange-500g",
    "name": "Fresh Crunchy Orange Carrot (Gajar)",
    "brand": "Fresho",
    "unit": "500 g",
    "category": "fresh-produce",
    "mrp": 38,
    "tags": [
      "carrot",
      "gajar",
      "salad",
      "vegetables",
      "fresh"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000071_16-fresho-carrot-orange.jpg",
    "basePrices": {
      "blinkit": 29,
      "zepto": 27,
      "instamart": 32,
      "bbnow": 28
    }
  },
  {
    "id": "fresh-capsicum-green-250g",
    "name": "Fresh Green Bell Pepper (Capsicum / Shimla Mirch)",
    "brand": "Fresho",
    "unit": "250 g",
    "category": "fresh-produce",
    "mrp": 34,
    "tags": [
      "capsicum",
      "shimla mirch",
      "bell pepper",
      "pizza",
      "fresh"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000067_27-fresho-capsicum-green.jpg",
    "basePrices": {
      "blinkit": 26,
      "zepto": 24,
      "instamart": 28,
      "bbnow": 25
    }
  },
  {
    "id": "fresh-cucumber-kheera-500g",
    "name": "Fresh Salad Cucumber (Kheera)",
    "brand": "Fresho",
    "unit": "500 g",
    "category": "fresh-produce",
    "mrp": 30,
    "tags": [
      "cucumber",
      "kheera",
      "salad",
      "cooling",
      "fresh"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000102_20-fresho-cucumber.jpg",
    "basePrices": {
      "blinkit": 22,
      "zepto": 20,
      "instamart": 24,
      "bbnow": 21
    }
  },
  {
    "id": "lays-indias-magic-masala-50g",
    "name": "Lay's India's Magic Masala Potato Chips",
    "brand": "Lay's",
    "unit": "50 g Pouch",
    "category": "snacks-munchies",
    "mrp": 20,
    "tags": [
      "chips",
      "lays",
      "magic masala",
      "blue lays",
      "potato chips",
      "snack"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40202278_13-lays-potato-chips-indian-magic-masala-best-quality-crunchy.jpg",
    "basePrices": {
      "blinkit": 20,
      "zepto": 19,
      "instamart": 20,
      "bbnow": 19
    }
  },
  {
    "id": "lays-american-cream-onion-50g",
    "name": "Lay's American Style Cream & Onion Chips",
    "brand": "Lay's",
    "unit": "50 g Pouch",
    "category": "snacks-munchies",
    "mrp": 20,
    "tags": [
      "chips",
      "lays",
      "cream and onion",
      "green lays",
      "potato chips",
      "snack"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/102745_20-lays-potato-chips-american-style-cream-onion-flavour.jpg",
    "basePrices": {
      "blinkit": 20,
      "zepto": 19,
      "instamart": 20,
      "bbnow": 19
    }
  },
  {
    "id": "lays-classic-salted-50g",
    "name": "Lay's Classic Salted Potato Chips",
    "brand": "Lay's",
    "unit": "50 g Pouch",
    "category": "snacks-munchies",
    "mrp": 20,
    "tags": [
      "chips",
      "lays",
      "classic salted",
      "yellow lays",
      "potato chips",
      "snack"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/102741_23-lays-potato-chips-simple-classic-salted.jpg",
    "basePrices": {
      "blinkit": 20,
      "zepto": 19,
      "instamart": 20,
      "bbnow": 19
    }
  },
  {
    "id": "kurkure-masala-munch-85g",
    "name": "Kurkure Masala Munch Crispy Snack",
    "brand": "Kurkure",
    "unit": "85 g Pouch",
    "category": "snacks-munchies",
    "mrp": 20,
    "tags": [
      "kurkure",
      "namkeen",
      "masala munch",
      "tedha hai par mera hai",
      "snack"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/294305_15-kurkure-namkeen-masala-munch.jpg",
    "basePrices": {
      "blinkit": 20,
      "zepto": 19,
      "instamart": 20,
      "bbnow": 19
    }
  },
  {
    "id": "bingo-mad-angles-achaari-66g",
    "name": "Bingo! Mad Angles Achaari Masti Chips",
    "brand": "Bingo!",
    "unit": "66 g Pouch",
    "category": "snacks-munchies",
    "mrp": 20,
    "tags": [
      "bingo",
      "mad angles",
      "achaari masti",
      "triangle chips",
      "snack"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40172829_11-bingo-mad-angles-chips-achaari-masti.jpg",
    "basePrices": {
      "blinkit": 20,
      "zepto": 18,
      "instamart": 20,
      "bbnow": 19
    }
  },
  {
    "id": "pringles-sour-cream-onion-107g",
    "name": "Pringles Sour Cream & Onion Potato Crisps",
    "brand": "Pringles",
    "unit": "107 g Can",
    "category": "snacks-munchies",
    "mrp": 125,
    "tags": [
      "pringles",
      "can",
      "potato crisps",
      "sour cream",
      "imported snack"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/100006683_37-pringles-sour-cream-onion.jpg",
    "basePrices": {
      "blinkit": 115,
      "zepto": 110,
      "instamart": 119,
      "bbnow": 112
    }
  },
  {
    "id": "doritos-nacho-cheese-chips-60g",
    "name": "Doritos Nacho Cheese Flavoured Tortilla Chips",
    "brand": "Doritos",
    "unit": "60 g Pouch",
    "category": "snacks-munchies",
    "mrp": 30,
    "tags": [
      "doritos",
      "nachos",
      "nacho cheese",
      "tortilla chips",
      "party snack"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40201381_14-doritos-nacho-chips-nacho-cheese.jpg",
    "basePrices": {
      "blinkit": 30,
      "zepto": 28,
      "instamart": 30,
      "bbnow": 29
    }
  },
  {
    "id": "haldirams-nagpur-bhujia-sev-400g",
    "name": "Haldiram's Nagpur Aloo Bhujia Namkeen",
    "brand": "Haldiram's",
    "unit": "400 g Pack",
    "category": "snacks-munchies",
    "mrp": 140,
    "tags": [
      "bhujia",
      "aloo bhujia",
      "haldirams",
      "namkeen",
      "sev",
      "tea snack"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40102198_2-haldirams-namkeen-aloo-bhujia-del.jpg",
    "basePrices": {
      "blinkit": 125,
      "zepto": 120,
      "instamart": 130,
      "bbnow": 122
    }
  },
  {
    "id": "haldirams-khatta-meetha-150g",
    "name": "Haldiram's Khatta Meetha Sweet & Sour Mixture",
    "brand": "Haldiram's",
    "unit": "150 g Pouch",
    "category": "snacks-munchies",
    "mrp": 45,
    "tags": [
      "khatta meetha",
      "haldirams",
      "namkeen",
      "mixture",
      "snack"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/263125_7-haldirams-namkeen-khatta-meetha.jpg",
    "basePrices": {
      "blinkit": 42,
      "zepto": 39,
      "instamart": 44,
      "bbnow": 40
    }
  },
  {
    "id": "act-ii-butter-lovers-microwave-popcorn-70g",
    "name": "ACT II Butter Lovers Microwave Popcorn",
    "brand": "ACT II",
    "unit": "70 g Pack",
    "category": "snacks-munchies",
    "mrp": 40,
    "tags": [
      "popcorn",
      "act ii",
      "butter lovers",
      "movie snack",
      "microwave"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/102609_7-act-ii-microwave-popcorn-butter.jpg",
    "basePrices": {
      "blinkit": 38,
      "zepto": 35,
      "instamart": 40,
      "bbnow": 36
    }
  },
  {
    "id": "coca-cola-original-taste-750ml",
    "name": "Coca-Cola Original Taste Cold Drink",
    "brand": "Coca-Cola",
    "unit": "750 ml Bottle",
    "category": "beverages",
    "mrp": 45,
    "tags": [
      "coke",
      "coca cola",
      "cold drink",
      "soda",
      "soft drink",
      "beverage"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/60000655_10-coca-cola-soft-drink-original-taste.jpg",
    "basePrices": {
      "blinkit": 45,
      "zepto": 42,
      "instamart": 45,
      "bbnow": 43
    }
  },
  {
    "id": "coca-cola-zero-sugar-can-300ml",
    "name": "Coca-Cola Zero Sugar Sparkling Drink Can",
    "brand": "Coca-Cola",
    "unit": "300 ml Can",
    "category": "beverages",
    "mrp": 40,
    "tags": [
      "coke zero",
      "diet coke",
      "zero sugar",
      "coca cola",
      "can",
      "keto"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40262162_2-coca-cola-soft-drink-zero-sugar-no-calories.jpg",
    "basePrices": {
      "blinkit": 40,
      "zepto": 38,
      "instamart": 40,
      "bbnow": 38
    }
  },
  {
    "id": "pepsi-cold-drink-330ml",
    "name": "Pepsi Zero Sugar / Classic Cola Can",
    "brand": "Pepsi",
    "unit": "330 ml Can",
    "category": "beverages",
    "mrp": 40,
    "tags": [
      "pepsi",
      "cola",
      "soda",
      "cold drink",
      "can"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40327059_5-pepsi-zero-sugar-soft-drink.jpg",
    "basePrices": {
      "blinkit": 38,
      "zepto": 36,
      "instamart": 40,
      "bbnow": 37
    }
  },
  {
    "id": "thums-up-charged-750ml",
    "name": "Thums Up Strong Taste Soft Drink",
    "brand": "Thums Up",
    "unit": "750 ml Bottle",
    "category": "beverages",
    "mrp": 45,
    "tags": [
      "thums up",
      "toofani",
      "cola",
      "strong cola",
      "soft drink"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40222670_2-thums-up-soft-drink.jpg",
    "basePrices": {
      "blinkit": 45,
      "zepto": 42,
      "instamart": 45,
      "bbnow": 43
    }
  },
  {
    "id": "sprite-lime-flavoured-cold-drink-750ml",
    "name": "Sprite Lime Flavoured Refreshing Cold Drink",
    "brand": "Sprite",
    "unit": "750 ml Bottle",
    "category": "beverages",
    "mrp": 45,
    "tags": [
      "sprite",
      "clear drink",
      "lime",
      "cold drink",
      "soda",
      "refreshing"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/276214_10-sprite-soft-drink-lime-flavoured.jpg",
    "basePrices": {
      "blinkit": 45,
      "zepto": 43,
      "instamart": 45,
      "bbnow": 42
    }
  },
  {
    "id": "mountain-dew-cold-drink-600ml",
    "name": "Mountain Dew Darr Ke Aage Jeet Hai Drink",
    "brand": "Mountain Dew",
    "unit": "600 ml Bottle",
    "category": "beverages",
    "mrp": 40,
    "tags": [
      "mountain dew",
      "dew",
      "citrus drink",
      "cold drink",
      "green soda"
    ],
    "image": "https://images.openfoodfacts.org/images/products/890/208/036/4060/front_en.3.400.jpg",
    "basePrices": {
      "blinkit": 38,
      "zepto": 36,
      "instamart": 40,
      "bbnow": 37
    }
  },
  {
    "id": "frooti-mango-drink-300ml",
    "name": "Frooti Fresh Mango Drink",
    "brand": "Frooti",
    "unit": "300 ml Bottle",
    "category": "beverages",
    "mrp": 20,
    "tags": [
      "frooti",
      "mango drink",
      "juice",
      "mango juice",
      "kids drink"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/265689_5-frooti-drink-fresh-n-juicy-mango.jpg",
    "basePrices": {
      "blinkit": 20,
      "zepto": 19,
      "instamart": 20,
      "bbnow": 19
    }
  },
  {
    "id": "maaza-mango-drink-600ml",
    "name": "Maaza Real Alphonso Mango Pulp Drink",
    "brand": "Maaza",
    "unit": "600 ml Bottle",
    "category": "beverages",
    "mrp": 42,
    "tags": [
      "maaza",
      "mango drink",
      "alphonso",
      "fruit drink",
      "sweet"
    ],
    "image": "https://images.openfoodfacts.org/images/products/871/822/632/3040/front_fr.22.400.jpg",
    "basePrices": {
      "blinkit": 40,
      "zepto": 38,
      "instamart": 42,
      "bbnow": 39
    }
  },
  {
    "id": "red-bull-energy-drink-can-250ml",
    "name": "Red Bull Energy Drink (Vitalizes Body & Mind)",
    "brand": "Red Bull",
    "unit": "250 ml Can",
    "category": "beverages",
    "mrp": 125,
    "tags": [
      "red bull",
      "energy drink",
      "caffeine",
      "wings",
      "party drink"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/13377_3-red-bull-energy-drink.jpg",
    "basePrices": {
      "blinkit": 120,
      "zepto": 115,
      "instamart": 125,
      "bbnow": 118
    }
  },
  {
    "id": "bisleri-mineral-water-500ml",
    "name": "Bisleri Packaged Mineral Water with Minerals",
    "brand": "Bisleri",
    "unit": "500 ml Bottle",
    "category": "beverages",
    "mrp": 10,
    "tags": [
      "bisleri",
      "mineral water",
      "packaged water",
      "drinking water"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/265876_4-bisleri-mineral-water.jpg",
    "basePrices": {
      "blinkit": 10,
      "zepto": 10,
      "instamart": 10,
      "bbnow": 10
    }
  },
  {
    "id": "cadbury-dairy-milk-silk-150g",
    "name": "Cadbury Dairy Milk Silk Pure Chocolate Bar",
    "brand": "Cadbury",
    "unit": "150 g Bar",
    "category": "chocolates-sweets",
    "mrp": 190,
    "tags": [
      "cadbury",
      "silk",
      "dairy milk",
      "chocolate",
      "sweet",
      "gift"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40019373_56-cadbury-dairy-milk-silk-chocolate-bar.jpg",
    "basePrices": {
      "blinkit": 175,
      "zepto": 169,
      "instamart": 179,
      "bbnow": 170
    }
  },
  {
    "id": "nestle-kitkat-4-finger-38g",
    "name": "Nestle KitKat 4-Finger Crispy Wafer Bar",
    "brand": "Nestle",
    "unit": "38.5 g Bar",
    "category": "chocolates-sweets",
    "mrp": 30,
    "tags": [
      "kitkat",
      "nestle",
      "chocolate",
      "wafer",
      "break"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40018531_79-nestle-kitkat-crispy-wafer-bar.jpg",
    "basePrices": {
      "blinkit": 28,
      "zepto": 27,
      "instamart": 30,
      "bbnow": 28
    }
  },
  {
    "id": "cadbury-5-star-chocolate-40g",
    "name": "Cadbury 5 Star Caramel & Nougat Bar",
    "brand": "Cadbury",
    "unit": "40 g Bar",
    "category": "chocolates-sweets",
    "mrp": 20,
    "tags": [
      "5 star",
      "cadbury",
      "caramel",
      "nougat",
      "chocolate bar"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40017792_38-cadbury-5-star-chocolate-bar.jpg",
    "basePrices": {
      "blinkit": 20,
      "zepto": 19,
      "instamart": 20,
      "bbnow": 19
    }
  },
  {
    "id": "snickers-peanut-bar-40g",
    "name": "Snickers Peanut Filled Caramel Chocolate Bar",
    "brand": "Snickers",
    "unit": "40 g Bar",
    "category": "chocolates-sweets",
    "mrp": 45,
    "tags": [
      "snickers",
      "peanuts",
      "caramel",
      "hunger",
      "chocolate bar"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/251209_25-snickers-peanut-filled-chocolate-bar.jpg",
    "basePrices": {
      "blinkit": 42,
      "zepto": 40,
      "instamart": 44,
      "bbnow": 41
    }
  },
  {
    "id": "haldirams-gulab-jamun-450g",
    "name": "Haldiram's Royal Gulab Jamun Tin",
    "brand": "Haldiram's",
    "unit": "450 g Tin",
    "category": "chocolates-sweets",
    "mrp": 125,
    "tags": [
      "gulab jamun",
      "haldirams",
      "indian sweet",
      "mithai",
      "dessert"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40001719_5-haldirams-gulab-jamun.jpg",
    "basePrices": {
      "blinkit": 115,
      "zepto": 110,
      "instamart": 119,
      "bbnow": 112
    }
  },
  {
    "id": "ferrero-rocher-16-pieces",
    "name": "Ferrero Rocher Hazelnut Chocolates Box",
    "brand": "Ferrero Rocher",
    "unit": "16 Pcs (200 g Box)",
    "category": "chocolates-sweets",
    "mrp": 599,
    "tags": [
      "ferrero rocher",
      "luxury chocolate",
      "hazelnut",
      "gifting",
      "sweet"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/118214_29-ferrero-rocher-chocolate.jpg",
    "basePrices": {
      "blinkit": 549,
      "zepto": 529,
      "instamart": 559,
      "bbnow": 535
    }
  },
  {
    "id": "parle-g-glucose-biscuits-250g",
    "name": "Parle-G Original Glucose Biscuits",
    "brand": "Parle",
    "unit": "250 g Pack",
    "category": "biscuits-bakery",
    "mrp": 25,
    "tags": [
      "parle g",
      "glucose biscuit",
      "chai biscuit",
      "tea time",
      "staple biscuit"
    ],
    "image": "https://images.openfoodfacts.org/images/products/890/171/913/4845/front_en.11.400.jpg",
    "basePrices": {
      "blinkit": 25,
      "zepto": 24,
      "instamart": 25,
      "bbnow": 24
    }
  },
  {
    "id": "britannia-good-day-cashew-100g",
    "name": "Britannia Good Day Rich Cashew Cookies",
    "brand": "Britannia",
    "unit": "100 g Pack",
    "category": "biscuits-bakery",
    "mrp": 30,
    "tags": [
      "good day",
      "cashew",
      "cookies",
      "britannia",
      "butter cookies"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40001606_19-britannia-good-day-cashew-cookies.jpg",
    "basePrices": {
      "blinkit": 28,
      "zepto": 26,
      "instamart": 30,
      "bbnow": 27
    }
  },
  {
    "id": "britannia-bourbon-biscuits-150g",
    "name": "Britannia Bourbon Chocolate Cream Biscuits",
    "brand": "Britannia",
    "unit": "150 g Pack",
    "category": "biscuits-bakery",
    "mrp": 35,
    "tags": [
      "bourbon",
      "chocolate biscuit",
      "cream biscuit",
      "britannia"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/263593_33-britannia-bourbon-chocolate-cream-biscuits.jpg",
    "basePrices": {
      "blinkit": 32,
      "zepto": 30,
      "instamart": 34,
      "bbnow": 31
    }
  },
  {
    "id": "britannia-marie-gold-biscuits-1kg",
    "name": "Britannia Marie Gold Crisp Tea Biscuits",
    "brand": "Britannia",
    "unit": "1 kg Saver Pack",
    "category": "biscuits-bakery",
    "mrp": 140,
    "tags": [
      "marie gold",
      "tea biscuit",
      "light biscuit",
      "britannia"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40197801_8-britannia-marie-gold-biscuits.jpg",
    "basePrices": {
      "blinkit": 125,
      "zepto": 119,
      "instamart": 129,
      "bbnow": 122
    }
  },
  {
    "id": "sunfeast-dark-fantasy-choco-fills-300g",
    "name": "Sunfeast Dark Fantasy Choco Fills Molten Cookies",
    "brand": "Sunfeast",
    "unit": "300 g Pack",
    "category": "biscuits-bakery",
    "mrp": 160,
    "tags": [
      "dark fantasy",
      "choco fills",
      "cookies",
      "chocolate biscuits",
      "molten"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40077104_18-sunfeast-dark-fantasy-biscuits-cookies-choco-fills.jpg",
    "basePrices": {
      "blinkit": 139,
      "zepto": 132,
      "instamart": 145,
      "bbnow": 135
    }
  },
  {
    "id": "oreo-original-vanilla-cream-120g",
    "name": "Oreo Original Vanilla Cream Sandwich Cookies",
    "brand": "Cadbury Oreo",
    "unit": "120 g Pack",
    "category": "biscuits-bakery",
    "mrp": 40,
    "tags": [
      "oreo",
      "vanilla cream",
      "sandwich cookie",
      "cadbury",
      "twist lick dunk"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/100423120_56-cadbury-oreo-creame-biscuit-vanilla.jpg",
    "basePrices": {
      "blinkit": 38,
      "zepto": 35,
      "instamart": 40,
      "bbnow": 36
    }
  },
  {
    "id": "britannia-toastea-rusk-273g",
    "name": "Britannia Toastea Premium Bake Elaichi Rusk",
    "brand": "Britannia",
    "unit": "273 g Pack",
    "category": "biscuits-bakery",
    "mrp": 50,
    "tags": [
      "rusk",
      "toastea",
      "elaichi rusk",
      "toast",
      "tea snack"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/312568_25-britannia-toastea-premium-bake-rusk-with-goodness-of-elaichi-sooji-wheat.jpg",
    "basePrices": {
      "blinkit": 45,
      "zepto": 42,
      "instamart": 48,
      "bbnow": 44
    }
  },
  {
    "id": "maggi-2-minute-masala-noodles-4-pack-280g",
    "name": "Nestle Maggi 2-Minute Masala Noodles (Pack of 4)",
    "brand": "Maggi",
    "unit": "280 g (4x70g)",
    "category": "instant-food",
    "mrp": 56,
    "tags": [
      "maggi",
      "noodles",
      "instant noodles",
      "masala",
      "2 minute noodles"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/266109_30-maggi-2-minute-instant-noodles-masala.jpg",
    "basePrices": {
      "blinkit": 54,
      "zepto": 52,
      "instamart": 55,
      "bbnow": 52
    }
  },
  {
    "id": "sunfeast-yippee-magic-masala-noodles-240g",
    "name": "Sunfeast YiPPee! Magic Masala Instant Noodles",
    "brand": "Sunfeast YiPPee!",
    "unit": "240 g (Pack of 4)",
    "category": "instant-food",
    "mrp": 55,
    "tags": [
      "yippee",
      "noodles",
      "magic masala",
      "sunfeast",
      "instant food"
    ],
    "image": "https://images.openfoodfacts.org/images/products/890/908/100/5251/front_en.16.400.jpg",
    "basePrices": {
      "blinkit": 50,
      "zepto": 48,
      "instamart": 52,
      "bbnow": 49
    }
  },
  {
    "id": "kelloggs-corn-flakes-475g",
    "name": "Kellogg's Original Crunchy Corn Flakes",
    "brand": "Kellogg's",
    "unit": "475 g Carton",
    "category": "instant-food",
    "mrp": 230,
    "tags": [
      "corn flakes",
      "kelloggs",
      "breakfast cereal",
      "milk cereal",
      "healthy"
    ],
    "image": "https://images.openfoodfacts.org/images/products/315/947/000/0120/front_en.147.400.jpg",
    "basePrices": {
      "blinkit": 205,
      "zepto": 199,
      "instamart": 215,
      "bbnow": 200
    }
  },
  {
    "id": "quaker-rolled-oats-400g",
    "name": "Quaker Rolled White Oats (100% Whole Grain)",
    "brand": "Quaker",
    "unit": "400 g Pouch",
    "category": "instant-food",
    "mrp": 105,
    "tags": [
      "oats",
      "quaker oats",
      "rolled oats",
      "healthy breakfast",
      "fibre"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/266122_19-quaker-oats-breakfast-cereal-rich-in-protein-dietary-fibre-nutritious-easy-to-cook.jpg",
    "basePrices": {
      "blinkit": 95,
      "zepto": 89,
      "instamart": 98,
      "bbnow": 92
    }
  },
  {
    "id": "chings-secret-schezwan-noodles-60g",
    "name": "Ching's Secret Spicy Schezwan Instant Noodles",
    "brand": "Ching's Secret",
    "unit": "60 g Pack",
    "category": "instant-food",
    "mrp": 20,
    "tags": [
      "chings",
      "schezwan",
      "chinese noodles",
      "desi chinese",
      "spicy noodles"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/100156682_3-chings-secret-schezwan-instant-noodles.jpg",
    "basePrices": {
      "blinkit": 19,
      "zepto": 18,
      "instamart": 20,
      "bbnow": 18
    }
  },
  {
    "id": "knorr-classic-mixed-vegetable-soup-45g",
    "name": "Knorr Classic Thick Mixed Vegetable Soup",
    "brand": "Knorr",
    "unit": "45 g Pouch",
    "category": "instant-food",
    "mrp": 40,
    "tags": [
      "soup",
      "knorr",
      "veg soup",
      "instant soup",
      "hot soup"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/266557_20-knorr-classic-mixed-vegetable-soup.jpg",
    "basePrices": {
      "blinkit": 38,
      "zepto": 35,
      "instamart": 40,
      "bbnow": 36
    }
  },
  {
    "id": "aashirvaad-sharbati-select-atta-5kg",
    "name": "Aashirvaad Select 100% MP Sharbati Atta",
    "brand": "Aashirvaad",
    "unit": "5 kg Bag",
    "category": "staples",
    "mrp": 340,
    "tags": [
      "atta",
      "aashirvaad",
      "wheat flour",
      "gehu ka atta",
      "roti",
      "staples"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/270242_18-aashirvaad-atta-select.jpg",
    "basePrices": {
      "blinkit": 315,
      "zepto": 299,
      "instamart": 320,
      "bbnow": 305
    }
  },
  {
    "id": "fortune-chakki-fresh-atta-5kg",
    "name": "Fortune Chakki Fresh 100% Pure Atta",
    "brand": "Fortune",
    "unit": "5 kg Bag",
    "category": "staples",
    "mrp": 250,
    "tags": [
      "atta",
      "fortune atta",
      "chakki fresh",
      "wheat flour",
      "roti"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40120175_7-fortune-chakki-fresh-atta-100-atta-0-maida.jpg",
    "basePrices": {
      "blinkit": 235,
      "zepto": 225,
      "instamart": 239,
      "bbnow": 228
    }
  },
  {
    "id": "daawat-rozana-super-basmati-rice-1kg",
    "name": "Daawat Rozana Super Basmati Rice",
    "brand": "Daawat",
    "unit": "1 kg Pouch",
    "category": "staples",
    "mrp": 110,
    "tags": [
      "rice",
      "basmati rice",
      "daawat",
      "chawal",
      "pulao",
      "staples"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40360360_1-daawat-super-basmati-rice.jpg",
    "basePrices": {
      "blinkit": 98,
      "zepto": 92,
      "instamart": 102,
      "bbnow": 95
    }
  },
  {
    "id": "india-gate-basmati-rice-super-1kg",
    "name": "India Gate Feast Rozzana Basmati Rice",
    "brand": "India Gate",
    "unit": "1 kg Pouch",
    "category": "staples",
    "mrp": 145,
    "tags": [
      "rice",
      "india gate",
      "basmati rice",
      "chawal",
      "biryani rice"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/190594_9-india-gate-basmati-rice-super.jpg",
    "basePrices": {
      "blinkit": 129,
      "zepto": 122,
      "instamart": 135,
      "bbnow": 125
    }
  },
  {
    "id": "tata-sampann-toor-dal-1kg",
    "name": "Tata Sampann Unpolished Toor Dal (Arhar)",
    "brand": "Tata Sampann",
    "unit": "1 kg Pouch",
    "category": "staples",
    "mrp": 195,
    "tags": [
      "toor dal",
      "arhar dal",
      "dal",
      "tata sampann",
      "protein",
      "unpolished"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40000291_16-tata-sampann-unpolished-toor-dalarhar-dal.jpg",
    "basePrices": {
      "blinkit": 179,
      "zepto": 169,
      "instamart": 185,
      "bbnow": 172
    }
  },
  {
    "id": "tata-sampann-moong-dal-500g",
    "name": "Tata Sampann Unpolished Moong Dal Split",
    "brand": "Tata Sampann",
    "unit": "500 g Pouch",
    "category": "staples",
    "mrp": 115,
    "tags": [
      "moong dal",
      "dal",
      "tata sampann",
      "protein",
      "khichdi"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/30007756_7-tata-sampann-unpolished-moong-dal-split.jpg",
    "basePrices": {
      "blinkit": 102,
      "zepto": 98,
      "instamart": 106,
      "bbnow": 99
    }
  },
  {
    "id": "fortune-sunlite-refined-sunflower-oil-1l",
    "name": "Fortune Sunlite Refined Sunflower Cooking Oil",
    "brand": "Fortune",
    "unit": "1 L Pouch",
    "category": "staples",
    "mrp": 175,
    "tags": [
      "oil",
      "cooking oil",
      "fortune",
      "sunflower oil",
      "tel",
      "staples"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/274145_19-fortune-sun-lite-sunflower-refined-oil.jpg",
    "basePrices": {
      "blinkit": 155,
      "zepto": 149,
      "instamart": 158,
      "bbnow": 152
    }
  },
  {
    "id": "dhara-kachi-ghani-mustard-oil-1l",
    "name": "Dhara Kachi Ghani Pure Mustard Oil",
    "brand": "Dhara",
    "unit": "1 L Bottle",
    "category": "staples",
    "mrp": 185,
    "tags": [
      "mustard oil",
      "sarson tel",
      "kachi ghani",
      "dhara",
      "cooking oil"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/212470_6-dhara-oil-mustard-kachi-ghani.jpg",
    "basePrices": {
      "blinkit": 168,
      "zepto": 159,
      "instamart": 172,
      "bbnow": 162
    }
  },
  {
    "id": "tata-salt-iodised-1kg",
    "name": "Tata Salt Vacuum Evaporated Iodised Salt",
    "brand": "Tata",
    "unit": "1 kg Pouch",
    "category": "staples",
    "mrp": 30,
    "tags": [
      "salt",
      "tata salt",
      "namak",
      "iodised salt",
      "staples",
      "cooking"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/241600_10-tata-salt-iodized.jpg",
    "basePrices": {
      "blinkit": 28,
      "zepto": 28,
      "instamart": 29,
      "bbnow": 28
    }
  },
  {
    "id": "madhur-pure-sugar-1kg",
    "name": "Madhur Pure & Sulphurless Crystal Sugar",
    "brand": "Madhur",
    "unit": "1 kg Pouch",
    "category": "staples",
    "mrp": 60,
    "tags": [
      "sugar",
      "cheeni",
      "sakkare",
      "madhur sugar",
      "staples"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/244096_7-madhur-sugar-refined.jpg",
    "basePrices": {
      "blinkit": 54,
      "zepto": 51,
      "instamart": 56,
      "bbnow": 52
    }
  },
  {
    "id": "nescafe-classic-instant-coffee-50g",
    "name": "Nescafe Classic 100% Pure Instant Coffee Jar",
    "brand": "Nescafe",
    "unit": "50 g Glass Jar",
    "category": "tea-coffee",
    "mrp": 210,
    "tags": [
      "coffee",
      "nescafe",
      "instant coffee",
      "caffeine",
      "hot drink"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/231187_14-nescafe-classic-100-pure-instant-coffee.jpg",
    "basePrices": {
      "blinkit": 195,
      "zepto": 189,
      "instamart": 199,
      "bbnow": 190
    }
  },
  {
    "id": "bru-instant-coffee-50g",
    "name": "Bru Instant Coffee Mixed with Roasted Chicory",
    "brand": "Bru",
    "unit": "50 g Jar",
    "category": "tea-coffee",
    "mrp": 140,
    "tags": [
      "coffee",
      "bru",
      "bru coffee",
      "instant coffee",
      "chicory"
    ],
    "image": "https://images.openfoodfacts.org/images/products/890/103/053/5895/front_en.3.400.jpg",
    "basePrices": {
      "blinkit": 128,
      "zepto": 122,
      "instamart": 132,
      "bbnow": 125
    }
  },
  {
    "id": "tata-tea-gold-250g",
    "name": "Tata Tea Gold Leaf & Gently Rolled Long Leaves",
    "brand": "Tata Tea",
    "unit": "250 g Pack",
    "category": "tea-coffee",
    "mrp": 170,
    "tags": [
      "tea",
      "chai",
      "tata tea",
      "tata tea gold",
      "assam tea"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/263642_23-tata-tea-gold-tea.jpg",
    "basePrices": {
      "blinkit": 155,
      "zepto": 148,
      "instamart": 159,
      "bbnow": 150
    }
  },
  {
    "id": "red-label-tea-250g",
    "name": "Brooke Bond Red Label Natural Care Tea",
    "brand": "Brooke Bond",
    "unit": "250 g Carton",
    "category": "tea-coffee",
    "mrp": 155,
    "tags": [
      "tea",
      "red label",
      "chai patti",
      "brooke bond",
      "swad apnepan ka"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/266575_20-red-label-tea.jpg",
    "basePrices": {
      "blinkit": 142,
      "zepto": 136,
      "instamart": 146,
      "bbnow": 138
    }
  },
  {
    "id": "cadbury-bournvita-500g",
    "name": "Cadbury Bournvita Chocolate Health Nutrition Drink",
    "brand": "Cadbury Bournvita",
    "unit": "500 g Jar",
    "category": "tea-coffee",
    "mrp": 245,
    "tags": [
      "bournvita",
      "cadbury",
      "health drink",
      "malt drink",
      "chocolate milk"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/206980_43-cadbury-chocolate-health-drink-bournvita.jpg",
    "basePrices": {
      "blinkit": 228,
      "zepto": 219,
      "instamart": 232,
      "bbnow": 222
    }
  },
  {
    "id": "horlicks-classic-malt-500g",
    "name": "Horlicks Classic Malt Health Nutrition Drink",
    "brand": "Horlicks",
    "unit": "500 g Jar",
    "category": "tea-coffee",
    "mrp": 275,
    "tags": [
      "horlicks",
      "malt drink",
      "health drink",
      "nutrition",
      "kids health"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/119386_15-horlicks-health-nutrition-drink-classic-malt.jpg",
    "basePrices": {
      "blinkit": 255,
      "zepto": 245,
      "instamart": 260,
      "bbnow": 248
    }
  },
  {
    "id": "dettol-liquid-handwash-refill-pouch-1500ml",
    "name": "Dettol Original Germ Protection Handwash Refill",
    "brand": "Dettol",
    "unit": "1500 ml Pouch",
    "category": "personal-home",
    "mrp": 235,
    "tags": [
      "dettol",
      "handwash",
      "soap",
      "germ protection",
      "hand hygiene"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40160740_24-dettol-liquid-handwash-skincare-everyday-protection-ph-balanced-moisturising.jpg",
    "basePrices": {
      "blinkit": 199,
      "zepto": 195,
      "instamart": 209,
      "bbnow": 198
    }
  },
  {
    "id": "dettol-bathing-soap-bar-75g",
    "name": "Dettol Original Germ Defence Bathing Soap Bar",
    "brand": "Dettol",
    "unit": "75 g Bar",
    "category": "personal-home",
    "mrp": 40,
    "tags": [
      "dettol",
      "soap",
      "bathing soap",
      "germ protection",
      "bath"
    ],
    "image": "https://images.openfoodfacts.org/images/products/629/512/001/0150/front_en.3.400.jpg",
    "basePrices": {
      "blinkit": 38,
      "zepto": 36,
      "instamart": 40,
      "bbnow": 37
    }
  },
  {
    "id": "lifebuoy-total-soap-125g",
    "name": "Lifebuoy Total 10 Germ Protection Soap Bar",
    "brand": "Lifebuoy",
    "unit": "125 g Bar",
    "category": "personal-home",
    "mrp": 42,
    "tags": [
      "lifebuoy",
      "soap",
      "bath soap",
      "germ protection",
      "hygiene"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/1219593_1-lifebuoy-total-germ-protection-soap-bar.jpg",
    "basePrices": {
      "blinkit": 39,
      "zepto": 37,
      "instamart": 41,
      "bbnow": 38
    }
  },
  {
    "id": "dove-intense-repair-shampoo-340ml",
    "name": "Dove Intense Repair Shampoo with Keratin Actives",
    "brand": "Dove",
    "unit": "340 ml Bottle",
    "category": "personal-home",
    "mrp": 320,
    "tags": [
      "shampoo",
      "dove",
      "hair care",
      "bath",
      "conditioner",
      "repair"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/268458_17-dove-intense-repair-shampoo.jpg",
    "basePrices": {
      "blinkit": 275,
      "zepto": 269,
      "instamart": 289,
      "bbnow": 270
    }
  },
  {
    "id": "head-shoulders-cool-menthol-shampoo-180ml",
    "name": "Head & Shoulders Cool Menthol Anti-Dandruff Shampoo",
    "brand": "Head & Shoulders",
    "unit": "180 ml Bottle",
    "category": "personal-home",
    "mrp": 180,
    "tags": [
      "shampoo",
      "head shoulders",
      "anti dandruff",
      "cool menthol",
      "hair care"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/267845_11-head-shoulders-anti-dandruff-shampoo-cool-menthol-energizes-scalp.jpg",
    "basePrices": {
      "blinkit": 165,
      "zepto": 159,
      "instamart": 172,
      "bbnow": 160
    }
  },
  {
    "id": "colgate-strong-teeth-toothpaste-44g",
    "name": "Colgate Strong Teeth Dental Cream Cavity Protection",
    "brand": "Colgate",
    "unit": "44 g Tube",
    "category": "personal-home",
    "mrp": 30,
    "tags": [
      "colgate",
      "toothpaste",
      "brushing",
      "dental care",
      "strong teeth"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/20005545_8-colgate-toothpaste-strong-teeth-anti-cavity.jpg",
    "basePrices": {
      "blinkit": 29,
      "zepto": 27,
      "instamart": 30,
      "bbnow": 28
    }
  },
  {
    "id": "nivea-soft-light-moisturiser-100ml",
    "name": "Nivea Soft Light Moisturiser Cream with Vitamin E",
    "brand": "Nivea",
    "unit": "100 ml Tub",
    "category": "personal-home",
    "mrp": 185,
    "tags": [
      "nivea",
      "moisturiser",
      "skin cream",
      "nivea soft",
      "body lotion"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/258583_17-nivea-soft-light-moisturiser-for-face-hand-body-non-sticky-cream-with-vitamin-e-jojoba-oil.jpg",
    "basePrices": {
      "blinkit": 169,
      "zepto": 159,
      "instamart": 175,
      "bbnow": 162
    }
  },
  {
    "id": "gillette-shaving-foam-sensitive-418g",
    "name": "Gillette Classic Sensitive Skin Shaving Foam",
    "brand": "Gillette",
    "unit": "418 g Can",
    "category": "personal-home",
    "mrp": 275,
    "tags": [
      "gillette",
      "shaving foam",
      "shave",
      "beard",
      "grooming"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/236284_10-gillette-classic-foam-shave-sensitive-lathers-quickly-hydrates.jpg",
    "basePrices": {
      "blinkit": 245,
      "zepto": 238,
      "instamart": 255,
      "bbnow": 240
    }
  },
  {
    "id": "surf-excel-easy-wash-detergent-powder-1kg",
    "name": "Surf Excel Easy Wash Detergent Washing Powder",
    "brand": "Surf Excel",
    "unit": "1 kg Pack",
    "category": "personal-home",
    "mrp": 155,
    "tags": [
      "surf excel",
      "detergent",
      "washing powder",
      "laundry",
      "clean"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40101707_14-surf-excel-easy-wash-detergent-powder.jpg",
    "basePrices": {
      "blinkit": 139,
      "zepto": 135,
      "instamart": 145,
      "bbnow": 138
    }
  },
  {
    "id": "ariel-matic-detergent-powder-1kg",
    "name": "Ariel Matic Front Load Washing Powder Detergent",
    "brand": "Ariel",
    "unit": "1 kg Box",
    "category": "personal-home",
    "mrp": 290,
    "tags": [
      "ariel",
      "detergent",
      "washing powder",
      "front load",
      "laundry"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40097081_17-ariel-matic-detergent-washing-powder-front-load.jpg",
    "basePrices": {
      "blinkit": 260,
      "zepto": 249,
      "instamart": 269,
      "bbnow": 252
    }
  },
  {
    "id": "vim-lemon-dishwash-liquid-gel-500ml",
    "name": "Vim Lemon Dishwash Gel with Power of 100 Lemons",
    "brand": "Vim",
    "unit": "500 ml Bottle",
    "category": "personal-home",
    "mrp": 125,
    "tags": [
      "vim",
      "dishwash",
      "dish soap",
      "utensil cleaner",
      "lemon gel"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/266962_12-vim-dishwash-liquid-gel-lemon.jpg",
    "basePrices": {
      "blinkit": 109,
      "zepto": 104,
      "instamart": 114,
      "bbnow": 108
    }
  },
  {
    "id": "harpic-power-plus-toilet-cleaner-1l",
    "name": "Harpic Power Plus Disinfectant Toilet Cleaner",
    "brand": "Harpic",
    "unit": "1 L Bottle",
    "category": "personal-home",
    "mrp": 230,
    "tags": [
      "harpic",
      "toilet cleaner",
      "bathroom cleaner",
      "disinfectant",
      "germs"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/298290_24-harpic-power-plus-disinfectant-toilet-cleaner-original.jpg",
    "basePrices": {
      "blinkit": 205,
      "zepto": 195,
      "instamart": 215,
      "bbnow": 199
    }
  },
  {
    "id": "lizol-disinfectant-floor-cleaner-citrus-1l",
    "name": "Lizol Disinfectant Surface & Floor Cleaner Citrus",
    "brand": "Lizol",
    "unit": "1 L Bottle",
    "category": "personal-home",
    "mrp": 235,
    "tags": [
      "lizol",
      "floor cleaner",
      "disinfectant",
      "surface cleaner",
      "citrus"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/263753_21-lizol-disinfectant-surface-floor-cleaner-liquid-citrus-kills-999-germs.jpg",
    "basePrices": {
      "blinkit": 209,
      "zepto": 199,
      "instamart": 218,
      "bbnow": 202
    }
  },
  {
    "id": "colin-glass-cleaner-spray-500ml",
    "name": "Colin Glass and Household Cleaner Spray",
    "brand": "Colin",
    "unit": "500 ml Spray",
    "category": "personal-home",
    "mrp": 115,
    "tags": [
      "colin",
      "glass cleaner",
      "spray",
      "mirror cleaner",
      "surface cleaner"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/263819_21-colin-glass-cleaner-liquid-spray-bottle-cleans-mirror-car-home-appliances.jpg",
    "basePrices": {
      "blinkit": 105,
      "zepto": 99,
      "instamart": 109,
      "bbnow": 102
    }
  },
  {
    "id": "odonil-room-air-freshener-natural-spring",
    "name": "Odonil One Touch Room Air Freshener Purifier",
    "brand": "Odonil",
    "unit": "1 pc Combo",
    "category": "personal-home",
    "mrp": 129,
    "tags": [
      "odonil",
      "air freshener",
      "room spray",
      "fragrance",
      "home aroma"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/30009483_1-odonil-one-touch-air-purifier-freshener-natural-spring-combo.jpg",
    "basePrices": {
      "blinkit": 118,
      "zepto": 112,
      "instamart": 124,
      "bbnow": 115
    }
  },
  {
    "id": "good-knight-gold-flash-refill-45ml",
    "name": "Good knight Flash Liquid Mosquito Vaporizer Refill",
    "brand": "Good knight",
    "unit": "45 ml Refill",
    "category": "personal-home",
    "mrp": 95,
    "tags": [
      "good knight",
      "mosquito repellent",
      "refill",
      "vaporizer",
      "machhar"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40197363_1-good-knight-flash-liquid-vapouriser-refill.jpg",
    "basePrices": {
      "blinkit": 89,
      "zepto": 84,
      "instamart": 92,
      "bbnow": 86
    }
  },
  {
    "id": "dolo-650-paracetamol-tablets-15pcs",
    "name": "Dolo 650 Paracetamol Fast Relief Tablets",
    "brand": "Micro Labs",
    "unit": "15 Tablets Strip",
    "category": "pharma-medicines",
    "mrp": 34,
    "tags": [
      "dolo",
      "dolo 650",
      "paracetamol",
      "fever",
      "headache",
      "body pain",
      "tablets",
      "medicine"
    ],
    "image": "https://cdn01.pharmeasy.in/dam/products/059346/dolo-650mg-strip-of-15-tablets-back-7-1597365150.jpg",
    "basePrices": {
      "blinkit": 32,
      "zepto": 30,
      "instamart": 31,
      "bbnow": 29
    }
  },
  {
    "id": "crocin-advance-500mg-tablets-15pcs",
    "name": "Crocin Advance 500mg Fast Action Tablets",
    "brand": "Crocin",
    "unit": "15 Tablets Strip",
    "category": "pharma-medicines",
    "mrp": 25,
    "tags": [
      "crocin",
      "crocin advance",
      "paracetamol",
      "fever",
      "headache",
      "pain relief",
      "tablets",
      "medicine"
    ],
    "image": "https://cdn01.pharmeasy.in/dam/products/049311/crocin-advance-500mg-strip-of-15-tablets-1-1632924167.jpg",
    "basePrices": {
      "blinkit": 24,
      "zepto": 22,
      "instamart": 23,
      "bbnow": 22
    }
  },
  {
    "id": "eno-fruit-salt-lemon-bottle-100g",
    "name": "Eno Fruit Salt Fast Acidity Relief Lemon",
    "brand": "Eno",
    "unit": "100 g Bottle",
    "category": "pharma-medicines",
    "mrp": 170,
    "tags": [
      "eno",
      "fruit salt",
      "acidity",
      "gas",
      "antacid",
      "lemon eno",
      "digestion",
      "heartburn"
    ],
    "image": "https://m.media-amazon.com/images/I/61Zkh63a8ML._SL1200_.jpg",
    "basePrices": {
      "blinkit": 160,
      "zepto": 152,
      "instamart": 158,
      "bbnow": 148
    }
  },
  {
    "id": "digene-acidity-gas-relief-gel-mint-200ml",
    "name": "Digene Acidity & Gas Relief Gel Mint Flavour",
    "brand": "Digene",
    "unit": "200 ml Bottle",
    "category": "pharma-medicines",
    "mrp": 185,
    "tags": [
      "digene",
      "digene gel",
      "acidity",
      "gas",
      "antacid",
      "mint",
      "stomach ache",
      "bloating"
    ],
    "image": "https://cdn01.pharmeasy.in/dam/products_otc/255390/digene-gel-acidity-gas-relief-200ml-mint-flavour-2-1600002900.jpg",
    "basePrices": {
      "blinkit": 172,
      "zepto": 165,
      "instamart": 169,
      "bbnow": 160
    }
  },
  {
    "id": "vicks-vaporub-relief-balm-50ml",
    "name": "Vicks VapoRub Cold & Cough Relief Balm",
    "brand": "Vicks",
    "unit": "50 ml Jar",
    "category": "pharma-medicines",
    "mrp": 180,
    "tags": [
      "vicks",
      "vaporub",
      "cold",
      "cough",
      "balm",
      "headache",
      "chest congestion",
      "blocked nose"
    ],
    "image": "https://cdn01.pharmeasy.in/dam/products_otc/181140/vicks-vaporub-50ml-relief-from-cold-cough-headache-and-body-pain-3-1654078369.jpg",
    "basePrices": {
      "blinkit": 168,
      "zepto": 159,
      "instamart": 165,
      "bbnow": 155
    }
  },
  {
    "id": "volini-pain-relief-spray-100g",
    "name": "Volini Joint & Muscle Pain Relief Maxx Spray",
    "brand": "Volini",
    "unit": "100 g Spray Can",
    "category": "pharma-medicines",
    "mrp": 350,
    "tags": [
      "volini",
      "pain relief spray",
      "muscle pain",
      "backache",
      "joint pain",
      "sprain",
      "spray"
    ],
    "image": "https://cdn01.pharmeasy.in/dam/products_otc/A55698/volini-pain-relief-spray-bottle-of-100g-6.8-1712725261.jpg",
    "basePrices": {
      "blinkit": 315,
      "zepto": 295,
      "instamart": 309,
      "bbnow": 289
    }
  },
  {
    "id": "moov-pain-relief-ointment-50g",
    "name": "Moov Fast Pain Relief Cream / Ointment",
    "brand": "Moov",
    "unit": "50 g Tube",
    "category": "pharma-medicines",
    "mrp": 210,
    "tags": [
      "moov",
      "pain relief cream",
      "backache",
      "muscle pain",
      "ointment",
      "ayurvedic"
    ],
    "image": "https://cdn01.pharmeasy.in/dam/products_otc/I35672/moov-pain-relief-specialist-oint-50gm-1.jpg",
    "basePrices": {
      "blinkit": 195,
      "zepto": 182,
      "instamart": 189,
      "bbnow": 179
    }
  },
  {
    "id": "hansaplast-washproof-bandages-20pcs",
    "name": "Hansaplast Washproof First Aid Medicated Bandages",
    "brand": "Hansaplast",
    "unit": "Pack of 20 Strips",
    "category": "pharma-medicines",
    "mrp": 65,
    "tags": [
      "hansaplast",
      "band aid",
      "bandage",
      "first aid",
      "wound",
      "cut",
      "washproof"
    ],
    "image": "https://cdn01.pharmeasy.in/dam/products_otc/I47491/hansaplast-bandage-washproof-box-of-8-7-1684586463.jpg",
    "basePrices": {
      "blinkit": 60,
      "zepto": 55,
      "instamart": 58,
      "bbnow": 54
    }
  },
  {
    "id": "electral-ors-powder-energy-21g",
    "name": "Electral WHO-ORS Rehydration Electrolyte Powder",
    "brand": "FDC Electral",
    "unit": "21.8 g Sachet",
    "category": "pharma-medicines",
    "mrp": 22,
    "tags": [
      "electral",
      "ors",
      "oral rehydration",
      "electrolyte",
      "dehydration",
      "energy",
      "sachet"
    ],
    "image": "https://images.apollo247.in/pub/media/catalog/product/E/L/ELE0304_1.jpg",
    "basePrices": {
      "blinkit": 21,
      "zepto": 20,
      "instamart": 21,
      "bbnow": 19
    }
  },
  {
    "id": "dettol-antiseptic-liquid-first-aid-250ml",
    "name": "Dettol Antiseptic Disinfectant Liquid for First Aid",
    "brand": "Dettol",
    "unit": "250 ml Bottle",
    "category": "pharma-medicines",
    "mrp": 155,
    "tags": [
      "dettol",
      "antiseptic",
      "disinfectant",
      "first aid",
      "liquid",
      "germ protection"
    ],
    "image": "https://m.media-amazon.com/images/I/71s-C9IuLvL.jpg",
    "basePrices": {
      "blinkit": 145,
      "zepto": 138,
      "instamart": 142,
      "bbnow": 135
    }
  },
  {
    "id": "strepsils-honey-lemon-lozenges-8pcs",
    "name": "Strepsils Sore Throat Relief Lozenges Honey & Lemon",
    "brand": "Strepsils",
    "unit": "Strip of 8 Lozenges",
    "category": "pharma-medicines",
    "mrp": 42,
    "tags": [
      "strepsils",
      "throat lozenges",
      "cough",
      "sore throat",
      "honey lemon",
      "goli"
    ],
    "image": "https://cdn01.pharmeasy.in/dam/products_otc/I32128/strepsils-honey-and-lemon-lozenges-3-1632776254.jpg",
    "basePrices": {
      "blinkit": 40,
      "zepto": 36,
      "instamart": 38,
      "bbnow": 35
    }
  },
  {
    "id": "dabur-pudin-hara-pearls-10pcs",
    "name": "Dabur Pudin Hara Cooling Pearls for Gas & Indigestion",
    "brand": "Dabur",
    "unit": "Strip of 10 Pearls",
    "category": "pharma-medicines",
    "mrp": 30,
    "tags": [
      "pudin hara",
      "dabur",
      "stomach ache",
      "gas",
      "indigestion",
      "mint",
      "ayurvedic"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/1200008567_3-dabur-pudin-hara-pearls-10-each-helps-relieve-gas-indigestion-stomachache.jpg",
    "basePrices": {
      "blinkit": 28,
      "zepto": 26,
      "instamart": 27,
      "bbnow": 25
    }
  },
  {
    "id": "saridon-headache-relief-tablets-10pcs",
    "name": "Saridon Triple Action Fast Headache Relief Tablets",
    "brand": "Saridon",
    "unit": "Strip of 10 Tablets",
    "category": "pharma-medicines",
    "mrp": 45,
    "tags": [
      "saridon",
      "headache",
      "pain relief",
      "migraine",
      "tablets",
      "triple action"
    ],
    "image": "https://cdn01.pharmeasy.in/dam/products_otc/156565/saridon-headache-relief-tablet-strip-of-10-tablets-2-1683872310.jpg",
    "basePrices": {
      "blinkit": 42,
      "zepto": 39,
      "instamart": 41,
      "bbnow": 38
    }
  },
  {
    "id": "otrivin-oxy-fast-relief-nasal-spray-10ml",
    "name": "Otrivin Oxy Fast Relief Adult Nasal Decongestant Spray",
    "brand": "Otrivin",
    "unit": "10 ml Spray Bottle",
    "category": "pharma-medicines",
    "mrp": 115,
    "tags": [
      "otrivin",
      "nasal spray",
      "blocked nose",
      "cold",
      "sinus",
      "decongestant"
    ],
    "image": "https://newassets.apollo247.com/pub/media/catalog/product/o/t/otr0041_4.jpg",
    "basePrices": {
      "blinkit": 108,
      "zepto": 99,
      "instamart": 105,
      "bbnow": 98
    }
  },
  {
    "id": "revital-h-daily-health-supplement-30pcs",
    "name": "Revital H Daily Health Supplement with Ginseng",
    "brand": "Revital H",
    "unit": "30 Capsules Bottle",
    "category": "pharma-medicines",
    "mrp": 340,
    "tags": [
      "revital",
      "revital h",
      "multivitamin",
      "energy",
      "capsules",
      "ginseng",
      "immunity"
    ],
    "image": "https://cdn01.pharmeasy.in/dam/products_otc/270552/revital-h-health-supplement-capsules-bottle-of-30-2-1614077313.jpg",
    "basePrices": {
      "blinkit": 310,
      "zepto": 285,
      "instamart": 299,
      "bbnow": 279
    }
  },
  {
    "id": "fresh-palak-spinach-250g",
    "name": "Fresh Green Palak (Spinach)",
    "brand": "Fresho",
    "unit": "250 g Bunch",
    "category": "fresh-produce",
    "mrp": 25,
    "tags": [
      "palak",
      "spinach",
      "saag",
      "green leafy",
      "sabzi",
      "fresh"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40050066_5-fresho-palak-organically-grown.jpg",
    "basePrices": {
      "blinkit": 20,
      "zepto": 18,
      "instamart": 19,
      "bbnow": 17
    }
  },
  {
    "id": "fresh-methi-fenugreek-250g",
    "name": "Fresh Green Methi Leaves (Fenugreek)",
    "brand": "Fresho",
    "unit": "250 g Bunch",
    "category": "fresh-produce",
    "mrp": 30,
    "tags": [
      "methi",
      "fenugreek",
      "leaves",
      "sabzi",
      "paratha",
      "fresh"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000112_22-fresho-methiventhaya-keerai-cleaned-without-roots.jpg",
    "basePrices": {
      "blinkit": 24,
      "zepto": 22,
      "instamart": 23,
      "bbnow": 20
    }
  },
  {
    "id": "fresh-green-peas-matar-500g",
    "name": "Fresh Green Peas (Hari Matar)",
    "brand": "Fresho",
    "unit": "500 g Pack",
    "category": "fresh-produce",
    "mrp": 60,
    "tags": [
      "matar",
      "green peas",
      "hari matar",
      "vegetables",
      "fresh"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40192104_11-fresho-frozen-green-peas.jpg",
    "basePrices": {
      "blinkit": 48,
      "zepto": 45,
      "instamart": 46,
      "bbnow": 42
    }
  },
  {
    "id": "fresh-pomegranate-anar-4pcs",
    "name": "Fresh Ruby Pomegranate (Kesar Anar)",
    "brand": "Fresho",
    "unit": "4 pcs (approx 800g)",
    "category": "fresh-produce",
    "mrp": 180,
    "tags": [
      "anar",
      "pomegranate",
      "fruit",
      "ruby",
      "kesar anar",
      "fresh"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000269_32-fresho-pomegranate.jpg",
    "basePrices": {
      "blinkit": 159,
      "zepto": 149,
      "instamart": 155,
      "bbnow": 142
    }
  },
  {
    "id": "fresh-sweet-lime-mosambi-1kg",
    "name": "Fresh Sweet Lime (Mosambi)",
    "brand": "Fresho",
    "unit": "1 kg Pack",
    "category": "fresh-produce",
    "mrp": 95,
    "tags": [
      "mosambi",
      "sweet lime",
      "citrus",
      "juice",
      "fruit",
      "fresh"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40033916_4-fresho-mosambi-organically-grown.jpg",
    "basePrices": {
      "blinkit": 82,
      "zepto": 75,
      "instamart": 79,
      "bbnow": 72
    }
  },
  {
    "id": "fresh-capsicum-green-shimla-mirch-500g",
    "name": "Fresh Green Capsicum (Shimla Mirch)",
    "brand": "Fresho",
    "unit": "500 g Pack",
    "category": "fresh-produce",
    "mrp": 45,
    "tags": [
      "capsicum",
      "shimla mirch",
      "green bell pepper",
      "sabzi",
      "fresh"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/10000069_24-fresho-capsicum-green.jpg",
    "basePrices": {
      "blinkit": 39,
      "zepto": 35,
      "instamart": 37,
      "bbnow": 34
    }
  },
  {
    "id": "amul-kool-cafe-flavoured-milk-can-200ml",
    "name": "Amul Kool Cafe Real Milk Can",
    "brand": "Amul",
    "unit": "200 ml Can",
    "category": "dairy-breakfast",
    "mrp": 40,
    "tags": [
      "amul kool",
      "coffee",
      "kool cafe",
      "flavoured milk",
      "beverage",
      "chilled"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/20005992_2-amul-kool-cafe-milk-coffee.jpg",
    "basePrices": {
      "blinkit": 40,
      "zepto": 38,
      "instamart": 39,
      "bbnow": 37
    }
  },
  {
    "id": "epigamia-greek-yogurt-blueberry-90g",
    "name": "Epigamia Artisanal Greek Yogurt Blueberry",
    "brand": "Epigamia",
    "unit": "90 g Cup",
    "category": "dairy-breakfast",
    "mrp": 60,
    "tags": [
      "epigamia",
      "greek yogurt",
      "blueberry",
      "dahi",
      "protein",
      "yogurt"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40075139_5-epigamia-greek-yogurt-blueberry.jpg",
    "basePrices": {
      "blinkit": 58,
      "zepto": 54,
      "instamart": 56,
      "bbnow": 52
    }
  },
  {
    "id": "mother-dairy-classic-curd-400g",
    "name": "Mother Dairy Classic Creamy Dahi",
    "brand": "Mother Dairy",
    "unit": "400 g Pouch",
    "category": "dairy-breakfast",
    "mrp": 35,
    "tags": [
      "mother dairy",
      "dahi",
      "curd",
      "dairy",
      "probiotic"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/m/40004532_9-mother-dairy-dahi-made-from-toned-milk.jpg",
    "basePrices": {
      "blinkit": 35,
      "zepto": 33,
      "instamart": 34,
      "bbnow": 32
    }
  },
  {
    "id": "amul-garlic-herbs-butter-100g",
    "name": "Amul Garlic & Herbs Delicious Butter",
    "brand": "Amul",
    "unit": "100 g Block",
    "category": "dairy-breakfast",
    "mrp": 62,
    "tags": [
      "amul butter",
      "garlic butter",
      "herbs",
      "butter",
      "toast"
    ],
    "image": "https://m.media-amazon.com/images/I/81-H33-YstL._AC_SL1500_.jpg",
    "basePrices": {
      "blinkit": 60,
      "zepto": 58,
      "instamart": 59,
      "bbnow": 57
    }
  },
  {
    "id": "too-yumm-karare-munchy-masala-80g",
    "name": "Too Yumm! Karare Munchy Masala",
    "brand": "Too Yumm!",
    "unit": "80 g Pack",
    "category": "snacks-munchies",
    "mrp": 20,
    "tags": [
      "too yumm",
      "karare",
      "masala",
      "snacks",
      "namkeen",
      "chips"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40155925_17-too-yumm-karare-munchy-masala.jpg",
    "basePrices": {
      "blinkit": 20,
      "zepto": 18,
      "instamart": 19,
      "bbnow": 18
    }
  },
  {
    "id": "cornitos-nacho-crisps-cheese-herbs-60g",
    "name": "Cornitos Nacho Crisps Cheese & Herbs",
    "brand": "Cornitos",
    "unit": "60 g Pack",
    "category": "snacks-munchies",
    "mrp": 40,
    "tags": [
      "cornitos",
      "nachos",
      "cheese",
      "chips",
      "snacks",
      "crisps"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/1200698_7-cornitos-nacho-crisps-cheese-herbs.jpg",
    "basePrices": {
      "blinkit": 38,
      "zepto": 35,
      "instamart": 37,
      "bbnow": 34
    }
  },
  {
    "id": "haldirams-moong-dal-namkeen-200g",
    "name": "Haldiram's Nagpur Salted Moong Dal",
    "brand": "Haldiram's",
    "unit": "200 g Pack",
    "category": "snacks-munchies",
    "mrp": 60,
    "tags": [
      "haldirams",
      "moong dal",
      "namkeen",
      "salted",
      "dal",
      "snacks"
    ],
    "image": "https://m.media-amazon.com/images/I/713T07hz+0L._SL1500_.jpg",
    "basePrices": {
      "blinkit": 56,
      "zepto": 52,
      "instamart": 54,
      "bbnow": 50
    }
  },
  {
    "id": "balaji-wafers-cream-onion-135g",
    "name": "Balaji Stack Up Potato Chips Cream & Onion",
    "brand": "Balaji",
    "unit": "135 g Can",
    "category": "snacks-munchies",
    "mrp": 99,
    "tags": [
      "balaji",
      "wafers",
      "chips",
      "cream and onion",
      "stack up"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40053581_2-balaji-cream-onion-chips.jpg",
    "basePrices": {
      "blinkit": 92,
      "zepto": 85,
      "instamart": 89,
      "bbnow": 82
    }
  },
  {
    "id": "bikaji-bhujia-sev-400g",
    "name": "Bikaji Aslee Bikaneri Bhujia Sev",
    "brand": "Bikaji",
    "unit": "400 g Pack",
    "category": "snacks-munchies",
    "mrp": 130,
    "tags": [
      "bikaji",
      "bhujia",
      "bikaneri bhujia",
      "sev",
      "namkeen"
    ],
    "image": "https://m.media-amazon.com/images/I/91u04nb3OJL._SL1500_.jpg",
    "basePrices": {
      "blinkit": 122,
      "zepto": 115,
      "instamart": 119,
      "bbnow": 110
    }
  },
  {
    "id": "haldirams-nut-cracker-peanuts-200g",
    "name": "Haldiram's Nut Cracker Masala Coated Peanuts",
    "brand": "Haldiram's",
    "unit": "200 g Pack",
    "category": "snacks-munchies",
    "mrp": 55,
    "tags": [
      "haldirams",
      "nut cracker",
      "peanuts",
      "sing bhujia",
      "namkeen"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/70000797_5-haldirams-namkeen-nut-cracker-del.jpg",
    "basePrices": {
      "blinkit": 52,
      "zepto": 48,
      "instamart": 50,
      "bbnow": 47
    }
  },
  {
    "id": "7up-lemon-lime-cold-drink-750ml",
    "name": "7UP Lemon-Lime Refreshing Sparkling Drink",
    "brand": "7UP",
    "unit": "750 ml Bottle",
    "category": "beverages",
    "mrp": 40,
    "tags": [
      "7up",
      "cold drink",
      "soft drink",
      "lemon lime",
      "soda"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40278806_2-7up-soft-drink-lemon-lime-flavour.jpg",
    "basePrices": {
      "blinkit": 39,
      "zepto": 37,
      "instamart": 38,
      "bbnow": 36
    }
  },
  {
    "id": "mirinda-orange-flavoured-drink-750ml",
    "name": "Mirinda Delicious Orange Fizzy Drink",
    "brand": "Mirinda",
    "unit": "750 ml Bottle",
    "category": "beverages",
    "mrp": 40,
    "tags": [
      "mirinda",
      "orange drink",
      "soft drink",
      "cold drink",
      "fizzy"
    ],
    "image": "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/931709d44c2e1d0d550405d0f175cc04",
    "basePrices": {
      "blinkit": 39,
      "zepto": 37,
      "instamart": 38,
      "bbnow": 36
    }
  },
  {
    "id": "paper-boat-aamras-mango-drink-250ml",
    "name": "Paper Boat Aamras Alphonso Mango Fruit Juice",
    "brand": "Paper Boat",
    "unit": "250 ml Pouch",
    "category": "beverages",
    "mrp": 35,
    "tags": [
      "paper boat",
      "aamras",
      "mango juice",
      "alphonso",
      "fruit drink"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/m/1201362_3-paper-boat-drink-aamras-pouchjaljeera-pouchdrinks-memories-aam-panna-carton-250ml.jpg",
    "basePrices": {
      "blinkit": 35,
      "zepto": 32,
      "instamart": 33,
      "bbnow": 30
    }
  },
  {
    "id": "real-fruit-power-mixed-fruit-juice-1l",
    "name": "Real Fruit Power Mixed Fruit Juice",
    "brand": "Real",
    "unit": "1 L Tetrapack",
    "category": "beverages",
    "mrp": 135,
    "tags": [
      "real juice",
      "mixed fruit",
      "juice",
      "tetrapack",
      "real"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/229922_12-real-fruit-power-juice-mixed.jpg",
    "basePrices": {
      "blinkit": 125,
      "zepto": 115,
      "instamart": 120,
      "bbnow": 112
    }
  },
  {
    "id": "tropicana-100-orange-juice-1l",
    "name": "Tropicana 100% Real Orange Juice",
    "brand": "Tropicana",
    "unit": "1 L Tetrapack",
    "category": "beverages",
    "mrp": 150,
    "tags": [
      "tropicana",
      "orange juice",
      "100 juice",
      "no added sugar",
      "fruit juice"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/s/229787-2_14-tropicana-100-orange-juice.jpg",
    "basePrices": {
      "blinkit": 139,
      "zepto": 129,
      "instamart": 135,
      "bbnow": 125
    }
  },
  {
    "id": "diet-coke-sparkling-can-300ml",
    "name": "Diet Coke No Sugar Sparkling Drink Can",
    "brand": "Coca-Cola",
    "unit": "300 ml Can",
    "category": "beverages",
    "mrp": 40,
    "tags": [
      "diet coke",
      "coke",
      "coca cola",
      "zero sugar",
      "soft drink can"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/100401162_20-coca-cola-diet-coke-soft-drink.jpg",
    "basePrices": {
      "blinkit": 40,
      "zepto": 38,
      "instamart": 39,
      "bbnow": 37
    }
  },
  {
    "id": "cadbury-dairy-milk-fruit-nut-80g",
    "name": "Cadbury Dairy Milk Fruit & Nut Chocolate Bar",
    "brand": "Cadbury",
    "unit": "80 g Bar",
    "category": "chocolates-sweets",
    "mrp": 95,
    "tags": [
      "dairy milk",
      "fruit and nut",
      "cadbury",
      "chocolate bar",
      "meetha"
    ],
    "image": "https://cdn.grofers.com/da/cms-assets/cms/product/9541e86a-a4c6-46e1-a03d-d7233d71bf5c.jpg",
    "basePrices": {
      "blinkit": 90,
      "zepto": 84,
      "instamart": 87,
      "bbnow": 82
    }
  },
  {
    "id": "nestle-munch-crunchy-chocolate-bar-32g",
    "name": "Nestle Munch Chocolate Coated Crunchy Wafer Bar",
    "brand": "Nestle",
    "unit": "32 g Bar",
    "category": "chocolates-sweets",
    "mrp": 20,
    "tags": [
      "munch",
      "nestle munch",
      "wafer chocolate",
      "crunchy",
      "chocolate"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40330847_1-nestle-munch-max-chocolate-coated-crunchy-wafer-bar-value-pack.jpg",
    "basePrices": {
      "blinkit": 20,
      "zepto": 18,
      "instamart": 19,
      "bbnow": 18
    }
  },
  {
    "id": "haldirams-soan-papdi-box-500g",
    "name": "Haldiram's Traditional Ghee Soan Papdi Box",
    "brand": "Haldiram's",
    "unit": "500 g Box",
    "category": "chocolates-sweets",
    "mrp": 160,
    "tags": [
      "soan papdi",
      "haldirams",
      "mithai",
      "ghee sweet",
      "diwali sweet"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/412744_5-haldirams-soan-papdi-made-with-cow-ghee.jpg",
    "basePrices": {
      "blinkit": 152,
      "zepto": 142,
      "instamart": 148,
      "bbnow": 138
    }
  },
  {
    "id": "hersheys-chocolate-syrup-bottle-623g",
    "name": "Hershey's Genuine Chocolate Flavour Dessert Syrup",
    "brand": "Hershey's",
    "unit": "623 g Bottle",
    "category": "chocolates-sweets",
    "mrp": 240,
    "tags": [
      "hersheys",
      "chocolate syrup",
      "hershey",
      "milkshake syrup",
      "dessert"
    ],
    "image": "https://m.media-amazon.com/images/I/617Y9Xm67eL.jpg",
    "basePrices": {
      "blinkit": 225,
      "zepto": 210,
      "instamart": 218,
      "bbnow": 204
    }
  },
  {
    "id": "britannia-little-hearts-biscuits-75g",
    "name": "Britannia Classic Little Hearts Sweet Sugar Glazed Biscuits",
    "brand": "Britannia",
    "unit": "75 g Pack",
    "category": "biscuits-bakery",
    "mrp": 20,
    "tags": [
      "little hearts",
      "britannia",
      "biscuits",
      "sweet biscuits",
      "cookies"
    ],
    "image": "https://m.media-amazon.com/images/I/71B9DPbrSnL._SL1500_.jpg",
    "basePrices": {
      "blinkit": 20,
      "zepto": 18,
      "instamart": 19,
      "bbnow": 18
    }
  },
  {
    "id": "parle-hide-seek-chocolate-chip-120g",
    "name": "Parle Hide & Seek Real Chocolate Chip Cookies",
    "brand": "Parle",
    "unit": "120 g Pack",
    "category": "biscuits-bakery",
    "mrp": 35,
    "tags": [
      "hide and seek",
      "parle",
      "chocochip",
      "cookies",
      "biscuits"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/302121_15-parle-hide-seek-chocolate.jpg",
    "basePrices": {
      "blinkit": 34,
      "zepto": 30,
      "instamart": 32,
      "bbnow": 29
    }
  },
  {
    "id": "sunfeast-moms-magic-cashew-almond-150g",
    "name": "Sunfeast Mom's Magic Rich Butter Cashew Cookies",
    "brand": "Sunfeast",
    "unit": "150 g Pack",
    "category": "biscuits-bakery",
    "mrp": 40,
    "tags": [
      "moms magic",
      "sunfeast",
      "butter cookies",
      "cashew almond",
      "biscuits"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40158266_12-sunfeast-moms-magic-cookies-cashew-almond.jpg",
    "basePrices": {
      "blinkit": 38,
      "zepto": 35,
      "instamart": 36,
      "bbnow": 34
    }
  },
  {
    "id": "britannia-jim-jam-sandwich-biscuits-138g",
    "name": "Britannia Treat Jim Jam Jam Filled Sandwich Biscuits",
    "brand": "Britannia",
    "unit": "138 g Pack",
    "category": "biscuits-bakery",
    "mrp": 40,
    "tags": [
      "jim jam",
      "britannia",
      "jam biscuits",
      "cream biscuits",
      "treat"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/100012363_15-britannia-treat-jim-jam-cream-biscuits.jpg",
    "basePrices": {
      "blinkit": 38,
      "zepto": 35,
      "instamart": 37,
      "bbnow": 34
    }
  },
  {
    "id": "top-ramen-masala-curry-noodles-280g",
    "name": "Nissin Top Ramen Curry Instant Noodles",
    "brand": "Nissin",
    "unit": "280 g (Pack of 4)",
    "category": "instant-food",
    "mrp": 60,
    "tags": [
      "top ramen",
      "curry noodles",
      "nissin",
      "maggi alternative",
      "instant noodles"
    ],
    "image": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=85,metadata=none,w=480,h=480/da/cms-assets/cms/product/rc-upload-1773288376130-192.jpg",
    "basePrices": {
      "blinkit": 58,
      "zepto": 52,
      "instamart": 55,
      "bbnow": 50
    }
  },
  {
    "id": "wai-wai-ready-to-eat-noodles-70g",
    "name": "Wai Wai Quick Masala Ready To Eat Noodles",
    "brand": "Wai Wai",
    "unit": "70 g Pack",
    "category": "instant-food",
    "mrp": 15,
    "tags": [
      "wai wai",
      "ready to eat",
      "spiced noodles",
      "instant noodles",
      "snack"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/20004319_8-wai-wai-ready-to-eat-noodles-veg-masala.jpg",
    "basePrices": {
      "blinkit": 15,
      "zepto": 14,
      "instamart": 14,
      "bbnow": 13
    }
  },
  {
    "id": "maggi-cuppa-masala-noodles-70g",
    "name": "Maggi Cuppa Masala Instant Noodles Cup",
    "brand": "Maggi",
    "unit": "70 g Cup",
    "category": "instant-food",
    "mrp": 50,
    "tags": [
      "maggi cuppa",
      "cup noodles",
      "maggi",
      "instant noodles cup"
    ],
    "image": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=85,metadata=none,w=480,h=480/app/images/products/sliding_image/370104a.jpg?ts=1664865646",
    "basePrices": {
      "blinkit": 48,
      "zepto": 44,
      "instamart": 46,
      "bbnow": 42
    }
  },
  {
    "id": "saffola-gold-pro-healthy-blended-oil-1l",
    "name": "Saffola Gold Pro Healthy Lifestyle Blended Cooking Oil",
    "brand": "Saffola",
    "unit": "1 L Pouch",
    "category": "staples",
    "mrp": 175,
    "tags": [
      "saffola gold",
      "cooking oil",
      "oil",
      "refined oil",
      "blended oil"
    ],
    "image": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=85,metadata=none,w=480,h=480/app/images/products/full_screen/pro_488306.jpg?ts=1684832795",
    "basePrices": {
      "blinkit": 162,
      "zepto": 152,
      "instamart": 158,
      "bbnow": 148
    }
  },
  {
    "id": "tata-sampann-unpolished-chana-dal-1kg",
    "name": "Tata Sampann Pure Unpolished Chana Dal",
    "brand": "Tata Sampann",
    "unit": "1 kg Pouch",
    "category": "staples",
    "mrp": 125,
    "tags": [
      "tata sampann",
      "chana dal",
      "dal",
      "pulses",
      "unpolished dal"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/40156310_10-tata-sampann-organic-chana-dal.jpg",
    "basePrices": {
      "blinkit": 118,
      "zepto": 109,
      "instamart": 114,
      "bbnow": 105
    }
  },
  {
    "id": "fortune-everyday-basmati-rice-1kg",
    "name": "Fortune Everyday Basmati Long Grain Fragrant Rice",
    "brand": "Fortune",
    "unit": "1 kg Pouch",
    "category": "staples",
    "mrp": 95,
    "tags": [
      "fortune basmati",
      "rice",
      "basmati rice",
      "chawal",
      "grain"
    ],
    "image": "https://www.bbassets.com/media/uploads/p/l/70000483_7-fortune-everyday-basmati-rice-full-grain-suitable-for-daily-cooking.jpg",
    "basePrices": {
      "blinkit": 89,
      "zepto": 79,
      "instamart": 84,
      "bbnow": 76
    }
  },
  {
    "id": "whisper-ultra-clean-sanitary-pads-15pcs",
    "name": "Whisper Ultra Clean Wings Sanitary Pads",
    "brand": "Whisper",
    "unit": "Pack of 15 XL",
    "category": "personal-home",
    "mrp": 180,
    "tags": [
      "whisper",
      "sanitary pads",
      "ultra clean",
      "pads",
      "hygiene"
    ],
    "image": "https://cdn01.pharmeasy.in/dam/products_otc/I40412/whisper-ultra-sanitary-pads-with-wings-15-pieces-xl-plus-2.jpg",
    "basePrices": {
      "blinkit": 169,
      "zepto": 155,
      "instamart": 162,
      "bbnow": 149
    }
  },
  {
    "id": "vim-dishwash-bar-lemon-300g",
    "name": "Vim Lemon Concentrated Dishwash Bar",
    "brand": "Vim",
    "unit": "300 g Bar",
    "category": "personal-home",
    "mrp": 30,
    "tags": [
      "vim bar",
      "dishwash bar",
      "utensil cleaner",
      "lemon soap"
    ],
    "image": "https://cdn01.pharmeasy.in/dam/products_otc/Y04370/vim-dishwash-bar-lemon-300g-7-1641795630.jpg",
    "basePrices": {
      "blinkit": 30,
      "zepto": 27,
      "instamart": 28,
      "bbnow": 26
    }
  }
];
