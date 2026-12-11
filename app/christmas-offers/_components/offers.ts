export interface ChristmasOffer {
  id: string;
  badgeType: string;
  discountValue: string;
  discountUnit: string;
  category: string;
  verified: boolean;
  storeName: string;
  storeLogo: string;
  storeHref: string;
  affiliateUrl: string;
  title: string;
  description: string;
  code?: string;
  details: string[];
}

export const CHRISTMAS_OFFERS: ChristmasOffer[] = [

  {
    id: "xmas-2",
    badgeType: "SALE",
    discountValue: "30%",
    discountUnit: "OFF",
    category: "EYEWEAR",
    verified: true,
    storeName: "Fytoo",
    storeLogo:
      "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782114026/fytoo-logo_pp9aoo.webp",
    storeHref: "/stores/fytoo-discount-code",
    affiliateUrl: "http://fytoo.sjv.io/c/4303217/1383992/16551?subid=1016b",
    title: "Fytoo Christmas Offers – 30% Off High-Index Lenses",
    description:
      "Get 30% off selected High-Index Lenses in the Fytoo Christmas Sale.",
    code: "XMAS15",
    details: [
      "Takes 30% off selected High-Index Lenses.",
      "Applies to eligible lens options during the Christmas Sale.",
      "The sale runs until December 30.",
      "Check the product page for lens options and prices.",
    ],
  },
  {
    id: "xmas-3",
    badgeType: "SALE",
    discountValue: "20%",
    discountUnit: "OFF",
    category: "EYEWEAR",
    verified: true,
    storeName: "Fytoo",
    storeLogo:
      "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782114026/fytoo-logo_pp9aoo.webp",
    storeHref: "/stores/fytoo-discount-code",
    affiliateUrl: "http://fytoo.sjv.io/c/4303217/1383992/16551?subid=1016b",
    title: "Fytoo Christmas Offers – 20% Off Gilded Lenses",
    description:
      "Get 20% off selected Gilded Lenses in the Fytoo Christmas Sale.",
    code: "XMAS15",
    details: [
      "Takes 20% off selected Gilded Lenses.",
      "Applies to eligible lens options during the Christmas Sale.",
      "Available for a limited time, until the promotion ends.",
      "Check the product page for lens options and prices.",
    ],
  },
  {
    id: "xmas-4",
    badgeType: "DEAL",
    discountValue: "15%",
    discountUnit: "OFF",
    category: "EYEWEAR",
    verified: true,
    storeName: "Fytoo",
    storeLogo:
      "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782114026/fytoo-logo_pp9aoo.webp",
    storeHref: "/stores/fytoo-discount-code",
    affiliateUrl: "http://fytoo.sjv.io/c/4303217/1383992/16551?subid=1016b",
    title: "Fytoo Christmas Deals – 15% Off Orders Over $90",
    description:
      "Use code XMAS15 to get 15% off Fytoo orders over $90 this Christmas.",
    code: "XMAS15",
    details: [
      "Enter code XMAS15 at checkout to get 15% off orders over $90.",
      "Valid during the Christmas sale period.",
      "Add eligible products to your cart to qualify.",
      "Check the terms for exclusions.",
    ],
  },
  {
    id: "xmas-5",
    badgeType: "DEAL",
    discountValue: "50%",
    discountUnit: "OFF",
    category: "MEAL KITS",
    verified: true,
    storeName: "Factor",
    storeLogo:
      "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782288848/factor75-coupon-code_a7lrym.webp",
    storeHref: "/stores/factor75-discount-code",
    affiliateUrl: "https://factorus.sjv.io/c/4303217/3278845/41435?subId1=1016",
    title: "Factor Coupon Code – Christmas Offer: 50% Off First Box + Free Greens",
    description:
      "Make the holiday season easier with 50% off your first Factor box and free Daily Greens with an active subscription.",
    code: "CB50FG",
    details: [
      "Get 50% off your first Factor box with this Christmas offer.",
      "Receive one free 3-pack of Daily Greens per box while supplies last.",
      "Meals are described by the brand as chef-prepared and delivered to your door, which can free up time during a busy December.",
      "A fit for people starting a Factor meal subscription before the holidays.",
    ],
  },
  {
    id: "xmas-6",
    badgeType: "DEAL",
    discountValue: "20%",
    discountUnit: "OFF",
    category: "COFFEE & APPLIANCES",
    verified: true,
    storeName: "OutIn",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796889554/outln-logo.webp",
    storeHref: "/stores/outin-discount-code",
    affiliateUrl: "https://www.awin1.com/cread.php?awinmid=36144&awinaffid=3180917",
    title: "OutIn Christmas Promo Code: 20% Off Coffee Machines",
    description:
      "Treat yourself or someone on your list to a select OutIn coffee machine at 20% off for a short time.",
    code: "",
    details: [
      "Take 20% off qualifying machines in the Christmas Sale.",
      "Enjoy café-style coffee in your kitchen or on the road.",
      "The holiday price applies to selected models only.",
      "A thoughtful present for anyone who loves a good cup.",
    ],
  },
  {
    id: "xmas-7",
    badgeType: "DEAL",
    discountValue: "15%",
    discountUnit: "OFF",
    category: "COFFEE & APPLIANCES",
    verified: true,
    storeName: "OutIn",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796889554/outln-logo.webp",
    storeHref: "/stores/outin-discount-code",
    affiliateUrl: "https://www.awin1.com/cread.php?awinmid=36144&awinaffid=3180917",
    title: "OutIn Christmas Discount Code: 15% Off Accessories",
    description:
      "Pick up the extras your coffee kit is missing with 15% holiday savings on OutIn accessories.",
    code: "",
    details: [
      "Get 15% off qualifying coffee add-ons.",
      "Browse cups, filters, travel cases, and other gear.",
      "Shop before the seasonal discount ends.",
      "Finish out your brewing setup while spending less.",
    ],
  },
  {
    id: "xmas-8",
    badgeType: "DEAL",
    discountValue: "15%",
    discountUnit: "OFF",
    category: "COFFEE & APPLIANCES",
    verified: true,
    storeName: "OutIn",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796889554/outln-logo.webp",
    storeHref: "/stores/outin-discount-code",
    affiliateUrl: "https://www.awin1.com/cread.php?awinmid=36144&awinaffid=3180917",
    title: "OutIn Christmas Coupon Code: Up to 15% Off Gift Sets",
    description:
      "Wrap up a ready-made coffee bundle and save as much as 15% on OutIn holiday sets.",
    code: "",
    details: [
      "Explore gift bundles put together for Christmas.",
      "Savings of up to 15% apply to chosen sets.",
      "An easy pick for the coffee enthusiast in your life.",
      "The deal runs only through the holiday promotion.",
    ],
  },
  {
    id: "xmas-9",
    badgeType: "DEAL",
    discountValue: "60%",
    discountUnit: "OFF",
    category: "SPORTSWEAR & FOOTWEAR",
    verified: true,
    storeName: "ANTA",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904710/anta-logo.webp",
    storeHref: "/stores/anta-discount-code",
    affiliateUrl: "https://anta.com/",
    title: "ANTA Christmas Promo Code: Up to 60% Off Holiday Gifts",
    description:
      "Check gifts off your list with markdowns of up to 60% on ANTA's holiday collection.",
    code: "",
    details: [
      "Save on selected apparel, shoes, and accessories.",
      "Find presents for hoopers, runners, and casual dressers.",
      "This Christmas pricing is available for a limited period.",
      "Give your own activewear lineup an update, too.",
    ],
  },
  {
    id: "xmas-10",
    badgeType: "DEAL",
    discountValue: "15%",
    discountUnit: "OFF",
    category: "SPORTSWEAR & FOOTWEAR",
    verified: true,
    storeName: "ANTA",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904710/anta-logo.webp",
    storeHref: "/stores/anta-discount-code",
    affiliateUrl: "https://anta.com/",
    title: "ANTA Christmas Discount Code: Extra 15% Off Orders of $150+",
    description:
      "Build a $150 holiday order and take an additional 15% off.",
    code: "",
    details: [
      "The extra discount kicks in once your total hits $150.",
      "Check out all your seasonal favorites together.",
      "A smart fit when you're buying several gifts.",
      "Place your order before the offer expires.",
    ],
  },
  {
    id: "xmas-11",
    badgeType: "DEAL",
    discountValue: "20%",
    discountUnit: "OFF",
    category: "SPORTSWEAR & FOOTWEAR",
    verified: true,
    storeName: "ANTA",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904710/anta-logo.webp",
    storeHref: "/stores/anta-discount-code",
    affiliateUrl: "https://anta.com/",
    title: "ANTA Christmas Coupon Code: Extra 20% Off Orders of $250+",
    description:
      "A qualifying cart of $250 or more earns another 20% off.",
    code: "",
    details: [
      "Reach $250 to unlock the added savings.",
      "Spend less on premium shoes and clothing.",
      "Applies to eligible items in the holiday promotion.",
      "Handy when you're shopping for the whole family.",
    ],
  },
  {
    id: "xmas-12",
    badgeType: "DEAL",
    discountValue: "25%",
    discountUnit: "OFF",
    category: "SPORTSWEAR & FOOTWEAR",
    verified: true,
    storeName: "ANTA",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904710/anta-logo.webp",
    storeHref: "/stores/anta-discount-code",
    affiliateUrl: "https://anta.com/",
    title: "ANTA Christmas Voucher Code: Extra 25% Off Orders of $350+",
    description:
      "Get the largest spend-based holiday discount here: an additional 25% off.",
    code: "",
    details: [
      "Order $350 or more to receive the extra 25%.",
      "Load up on accessories, footwear, and apparel.",
      "Makes sense for large seasonal shopping trips.",
      "This Christmas deal won't be around for long.",
    ],
  },
  {
    id: "xmas-13",
    badgeType: "DEAL",
    discountValue: "5%",
    discountUnit: "OFF",
    category: "SOLAR & POWER",
    verified: true,
    storeName: "Jackery",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904960/jackery-logo.webp",
    storeHref: "/stores/jackery-discount-code",
    affiliateUrl: "https://ca.jackery.com/",
    title: "Jackery Christmas Promo Code: 5% Off Orders Over $1,500",
    description:
      "Join the Holiday Wishlist event to get a 5% coupon for qualifying purchases.",
    code: "",
    details: [
      "Take part in the 2027 Gift Wishlist campaign.",
      "Use your 5% coupon on an order above $1,500.",
      "Surprise Christmas gifts will go to 20 lucky participants.",
      "The offer is tied to the holiday campaign period.",
    ],
  },
  {
    id: "xmas-14",
    badgeType: "DEAL",
    discountValue: "$1,000",
    discountUnit: "PRIZE",
    category: "SOLAR & POWER",
    verified: true,
    storeName: "Jackery",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904960/jackery-logo.webp",
    storeHref: "/stores/jackery-discount-code",
    affiliateUrl: "https://ca.jackery.com/",
    title: "Jackery Christmas Deals: Win Gift Cards in the Holiday Event",
    description:
      "Take part in Jackery's Christmas campaign for a shot at a gift card.",
    code: "",
    details: [
      "The top gift card prize is worth $1,000.",
      "Cards valued at $500 and $200 are also up for grabs.",
      "Enter while the limited-time event is open.",
      "All eligible entrants get a 5% coupon.",
    ],
  },
  {
    id: "xmas-15",
    badgeType: "DEAL",
    discountValue: "$2,729",
    discountUnit: "DEAL",
    category: "SOLAR & POWER",
    verified: true,
    storeName: "Jackery",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904960/jackery-logo.webp",
    storeHref: "/stores/jackery-discount-code",
    affiliateUrl: "https://ca.jackery.com/",
    title: "Jackery Christmas Offers: Solar Generator HomePower 3600 Plus",
    description:
      "Get your home ready for outages with the HomePower 3600 Plus at Christmas sale pricing.",
    code: "",
    details: [
      "Order the Solar Generator HomePower 3600 Plus for $2,729.",
      "Get 3600W of output and 3584Wh of capacity.",
      "Coverage includes a 5-year warranty, with a battery lifespan of 10+ years.",
      "Qualifying purchases are eligible for 0% APR financing.",
    ],
  },
  {
    id: "xmas-16",
    badgeType: "DEAL",
    discountValue: "$1,359",
    discountUnit: "DEAL",
    category: "SOLAR & POWER",
    verified: true,
    storeName: "Jackery",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904960/jackery-logo.webp",
    storeHref: "/stores/jackery-discount-code",
    affiliateUrl: "https://ca.jackery.com/",
    title: "Jackery Christmas Deals: FridgeGuard + Battery Pack",
    description:
      "Plan ahead for power cuts with a discounted FridgeGuard and Battery Pack combo.",
    code: "",
    details: [
      "Pay $1,359 for the FridgeGuard + Battery Pack.",
      "Draw on 800W of output and 2048Wh of capacity.",
      "Comes with a 5-year warranty and a 10+ year battery lifespan.",
      "Eligible shoppers have the option of 0% APR financing.",
    ],
  },
  {
    id: "xmas-17",
    badgeType: "DEAL",
    discountValue: "70%",
    discountUnit: "OFF",
    category: "SPORTS & FITNESS",
    verified: true,
    storeName: "Decathlon",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/decathlon-logo.webp",
    storeHref: "/stores/decathlon-coupon-code",
    affiliateUrl:
      "https://performance.gotrackier.com/click?campaign_id=4927&pub_id=1015",
    title: "Decathlon Christmas Deals: Up to 70% Off Sports Collection",
    description:
      "Gear up for the holidays with Decathlon markdowns of up to 70% on sports products and festive must-haves.",
    code: "",
    details: [
      "Save as much as 70% on selected items in the Christmas sale.",
      "Browse shoes, clothing, workout equipment, and outdoor basics for a range of activities.",
      "Collect 2X membership points on promotion orders above ₹1,999.",
      "Refresh your own kit or pick up presents for sporty friends.",
    ],
  },
  {
    id: "xmas-18",
    badgeType: "DEAL",
    discountValue: "₹3,000",
    discountUnit: "OFF",
    category: "SPORTS & FITNESS",
    verified: true,
    storeName: "Decathlon",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/decathlon-logo.webp",
    storeHref: "/stores/decathlon-coupon-code",
    affiliateUrl:
      "https://performance.gotrackier.com/click?campaign_id=4927&pub_id=1015",
    title: "Decathlon Christmas Offers: Up to ₹3,000 Bank Discount",
    description:
      "Pay with an eligible card to take as much as ₹3,000 off your Decathlon order instantly.",
    code: "",
    details: [
      "The instant discount of up to ₹3,000 applies to select credit card EMI transactions.",
      "Participating banks are HDFC Bank, YES Bank, RBL Bank, and Federal Bank.",
      "Cut the cost of fitness products and sports equipment.",
      "Worth considering if you have a bigger festive purchase in mind.",
    ],
  },
  {
    id: "xmas-19",
    badgeType: "DEAL",
    discountValue: "70%",
    discountUnit: "OFF",
    category: "SPORTS & FITNESS",
    verified: true,
    storeName: "Decathlon",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/decathlon-logo.webp",
    storeHref: "/stores/decathlon-coupon-code",
    affiliateUrl:
      "https://performance.gotrackier.com/click?campaign_id=4927&pub_id=1015",
    title: "Decathlon Christmas Deals: Winter Kit Up to 70% Off",
    description:
      "Get ready for chilly outings with up to 70% off winter sports essentials.",
    code: "",
    details: [
      "Find discounts on selected pieces from the winter collection.",
      "Pick up cozy layers, accessories, and cold-weather outdoor gear.",
      "Pull together your winter sports setup in one place.",
      "A timely sale for your seasonal holiday shopping.",
    ],
  },
  {
    id: "xmas-20",
    badgeType: "DEAL",
    discountValue: "₹1,999",
    discountUnit: "UNDER",
    category: "SPORTS & FITNESS",
    verified: true,
    storeName: "Decathlon",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/decathlon-logo.webp",
    storeHref: "/stores/decathlon-coupon-code",
    affiliateUrl:
      "https://performance.gotrackier.com/click?campaign_id=4927&pub_id=1015",
    title: "Decathlon Christmas Offers: Gifts Under ₹1,999",
    description:
      "Keep your gift budget in check with Decathlon festive picks priced below ₹1,999.",
    code: "",
    details: [
      "Look through sporty presents and accessories under the ₹1,999 mark.",
      "Get up to 70% off selected holiday items.",
      "Choose practical gifts for people who enjoy staying active.",
      "Shop affordably for loved ones or for yourself.",
    ],
  },
  {
    id: "xmas-21",
    badgeType: "DEAL",
    discountValue: "₹799",
    discountUnit: "DEAL",
    category: "SPORTS & FITNESS",
    verified: true,
    storeName: "Decathlon",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/decathlon-logo.webp",
    storeHref: "/stores/decathlon-coupon-code",
    affiliateUrl:
      "https://performance.gotrackier.com/click?campaign_id=4927&pub_id=1015",
    title: "Decathlon Christmas Deal: Women's Trainer Shoes for ₹799",
    description:
      "Step into your next workout with Decathlon Women's Breathable Trainer Shoes at a festive price of ₹799.",
    code: "",
    details: [
      "Pay 75% less than the original ₹3,249.",
      "Train daily in a breathable pair made for workouts.",
      "Get the navy blue style at its reduced price.",
      "A handy gift idea for women who love sports.",
    ],
  },
  {
    id: "xmas-22",
    badgeType: "DEAL",
    discountValue: "₹799",
    discountUnit: "DEAL",
    category: "SPORTS & FITNESS",
    verified: true,
    storeName: "Decathlon",
    storeLogo:
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/decathlon-logo.webp",
    storeHref: "/stores/decathlon-coupon-code",
    affiliateUrl:
      "https://performance.gotrackier.com/click?campaign_id=4927&pub_id=1015",
    title: "Decathlon Christmas Offer: Women's Walking Shoes for ₹799",
    description:
      "Enjoy easy, comfortable strides with Decathlon Women's Walking Slip-On Trainer Shoes at ₹799.",
    code: "",
    details: [
      "The reduced price gives you 33% off.",
      "Cushioning adds comfort to your everyday walks.",
      "Wear them on trips, casual outings, and daily errands.",
      "An affordable footwear pick for the holiday season.",
    ],
  },
];
