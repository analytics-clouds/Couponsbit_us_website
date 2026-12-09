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
];
