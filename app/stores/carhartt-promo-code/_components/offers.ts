export interface Coupon {
  id: string;
  topLabel?: string;
  mainValue?: string;
  offText?: string;
  label?: string;
  value?: string;
  title: string;
  desc?: string;
  description: string;
  code?: string;
  points: string[];
  bullets?: string[];
  verified?: string;
  userType?: string;
  validTill?: string;
}

export const CARHARTT_COUPONS: Coupon[] = [
  {
    id: "carhartt1",
    topLabel: "SAVE",
    mainValue: "STOREWIDE",
    offText: "DEAL",
    title: "Carhartt Promo Code: Storewide Savings",
    description: "Take advantage of limited-time savings on eligible Carhartt products.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Find special pricing across the Carhartt store.",
      "Browse workwear, jackets, boots, and accessories.",
      "The discount covers eligible products.",
      "This promotion runs for a short time.",
    ],
  },
  {
    id: "carhartt2",
    topLabel: "GET",
    mainValue: "FREE",
    offText: "SHIPPING",
    title: "Carhartt Promo Code: Free Shipping on Orders Over $125",
    description: "Skip the delivery fee when your order reaches $125.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Get free shipping on orders of $125 or more.",
      "Valid on eligible Carhartt purchases.",
      "The shipping discount applies to qualifying orders.",
      "Available for a limited time.",
    ],
  },
  {
    id: "carhartt3",
    topLabel: "GET",
    mainValue: "FREE",
    offText: "SHIPPING",
    title: "Carhartt Discount Code: Free Storewide Shipping",
    description: "Have your Carhartt favorites delivered without a shipping charge.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Enjoy free shipping on eligible storewide orders.",
      "Look through clothing, footwear, and work gear.",
      "Qualifying purchases carry no shipping fees.",
      "The online offer is limited in time.",
    ],
  },
  {
    id: "carhartt4",
    topLabel: "GET",
    mainValue: "FREE",
    offText: "SHIPPING",
    title: "Carhartt Discount Code: Free Shipping on Select Items",
    description: "Save on delivery for chosen Carhartt products.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Get free shipping on eligible items.",
      "Covers selected apparel and accessories.",
      "Only qualifying purchases are included.",
      "The offer is valid for a limited period.",
    ],
  },
  {
    id: "carhartt5",
    topLabel: "UP TO",
    mainValue: "15%",
    offText: "OFF",
    title: "Carhartt Coupon Code: Save Up to 15%",
    description: "Trim up to 15% off your next Carhartt order.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Save as much as 15% on eligible products.",
      "Shop workwear, outerwear, and daily basics.",
      "The discount applies to qualifying purchases.",
      "A promotional offer available for a short time.",
    ],
  },
  {
    id: "carhartt6",
    topLabel: "EXTRA",
    mainValue: "15%",
    offText: "OFF",
    title: "Carhartt Coupon Code: Extra 15% Off",
    description: "Pick up another 15% off selected items.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Take an extra 15% off eligible purchases.",
      "A good time to buy premium workwear for less.",
      "Valid on qualifying products only.",
      "Available for a limited time.",
    ],
  },
  {
    id: "carhartt7",
    topLabel: "UP TO",
    mainValue: "10%",
    offText: "OFF",
    title: "Carhartt Offers Code: Save Up to 10%",
    description: "Get instant savings on eligible Carhartt items.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Receive up to 10% off your order.",
      "Valid on qualifying Carhartt merchandise.",
      "Save on clothing, gear, and accessories.",
      "This online deal is time-limited.",
    ],
  },
  {
    id: "carhartt8",
    topLabel: "SAVE",
    mainValue: "WORKWEAR",
    offText: "DEAL",
    title: "Carhartt Offers Code: Shop Workwear for Less",
    description: "Buy dependable gear at lower prices.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Save on jackets, hoodies, pants, and boots.",
      "Browse workwear made to last.",
      "Discounts cover selected collections.",
      "Shop while the promotions are active.",
    ],
  },
  {
    id: "carhartt9",
    topLabel: "GET",
    mainValue: "FREE",
    offText: "SHIPPING",
    title: "Carhartt Voucher Code: Free Shipping Deals",
    description: "Get more from your online order with free shipping.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Enjoy free shipping on selected Carhartt purchases.",
      "Applies to eligible products and order totals.",
      "A simple way to cut delivery costs.",
      "The offer lasts for a limited time.",
    ],
  },
  {
    id: "carhartt10",
    topLabel: "SAVE",
    mainValue: "SEASONAL",
    offText: "DEAL",
    title: "Carhartt Voucher Code: Seasonal Savings",
    description: "Refresh your wardrobe with Carhartt's latest offers.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Look for discounts across popular product categories.",
      "Shop durable clothing and accessories.",
      "Find limited-time savings on eligible items.",
      "New deals appear throughout the promotion.",
    ],
  },
  {
    id: "carhartt11",
    topLabel: "SALE",
    mainValue: "STOREWIDE",
    offText: "DEAL",
    title: "Carhartt Sales: Storewide Deals & Offers",
    description: "See ongoing savings throughout the Carhartt collection.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Shop discounted workwear, outerwear, and accessories.",
      "Save on selected men's and women's styles.",
      "Check seasonal promotions on qualifying products.",
      "Offers are available while supplies last.",
    ],
  },
];


