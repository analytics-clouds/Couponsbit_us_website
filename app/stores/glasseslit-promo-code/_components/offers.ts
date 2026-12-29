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

export const GLASSESLIT_COUPONS: Coupon[] = [
  {
    id: "glasseslit1",
    topLabel: "NEW YEAR",
    mainValue: "OFFERS",
    offText: "DEALS",
    title: "GlassesLit New Year Offers: Save With Happy New Year Deals",
    description: "Ring in the new year with eyewear markdowns, a BOGO deal, and free shipping.",
    verified: "",
    userType: "All Users",
    validTill: "31 Jan 2027",
    points: [
      "Browse the Happy New Year Sale for savings on many eyeglasses and sunglasses.",
      "Buy one pair of frames with lenses and take 50% off the second pair.",
      "Get free shipping on orders over $69 across the US and Canada.",
      "Pair seasonal discounts with featured frame deals to save even more.",
    ],
  },
  {
    id: "glasseslit2",
    topLabel: "SAVE",
    mainValue: "43%",
    offText: "OFF",
    title: "GlassesLit Discount Code: Save 43% on Spring Hinge Eyeglasses",
    description: "Move to comfortable spring hinge frames at a reduced price.",
    verified: "",
    userType: "All Users",
    validTill: "31 Jan 2027",
    points: [
      "Pay $17 instead of $29.95 for the 100415 Cateye Spring Hinge Eyeglasses, a 43% savings.",
      "Lightweight spring hinges add comfort for everyday wear.",
      "Choose from multiple sizes to find a better fit.",
      "Works for prescription lenses or fashion-only use.",
    ],
  },
  {
    id: "glasseslit3",
    topLabel: "FLAT",
    mainValue: "43%",
    offText: "OFF",
    title: "GlassesLit Coupon Code: 43% Off Cateye Eyeglasses",
    description: "Update your look with trendy cateye glasses for less.",
    verified: "",
    userType: "All Users",
    validTill: "31 Jan 2027",
    points: [
      "Take 43% off the 100413 Cateye Spring Hinge Eyeglasses.",
      "Pay just $17, down from $29.95.",
      "Flexible spring hinges provide extra comfort.",
      "Fits everyday prescription lenses.",
    ],
  },
  {
    id: "glasseslit4",
    topLabel: "SAVE",
    mainValue: "43%",
    offText: "OFF",
    title: "GlassesLit Voucher Code: Save 43% on Geometric Frames",
    description: "Get fashionable geometric eyeglasses while the sale is on.",
    verified: "",
    userType: "All Users",
    validTill: "31 Jan 2027",
    points: [
      "Take 43% off the 100395 Geometric Spring Hinge Eyeglasses.",
      "The price falls from $29.95 to $17.",
      "Spring hinges keep the fit secure and comfortable.",
      "Choose from several frame sizes.",
    ],
  },
  {
    id: "glasseslit5",
    topLabel: "BOGO",
    mainValue: "50%",
    offText: "OFF",
    title: "GlassesLit Deals: Buy 1, Get 1 50% Off",
    description: "Save more when you order more than one pair.",
    verified: "",
    userType: "All Users",
    validTill: "31 Jan 2027",
    points: [
      "Buy one pair of frames with lenses and get the second pair for 50% off.",
      "Mix and match eligible eyeglasses and sunglasses.",
      "An easy way to add a spare pair for less.",
      "The offer covers qualifying frames with lenses.",
    ],
  },
  {
    id: "glasseslit6",
    topLabel: "FREE",
    mainValue: "SHIPPING",
    offText: "OVER $69",
    title: "GlassesLit Offers: Free Shipping Over $69",
    description: "Larger eyewear orders ship at no cost.",
    verified: "",
    userType: "All Users",
    validTill: "31 Jan 2027",
    points: [
      "Get free shipping on orders over $69 within the US and Canada.",
      "Pair shipping savings with current frame discounts.",
      "Order prescription glasses, sunglasses, and accessories together.",
      "No coupon code is needed on eligible orders.",
    ],
  },
  {
    id: "glasseslit7",
    topLabel: "SAVE",
    mainValue: "43%",
    offText: "OFF",
    title: "GlassesLit Promo Code: Save 43% on Aviator Eyeglasses",
    description: "Get modern aviator frames at a limited-time price.",
    verified: "",
    userType: "All Users",
    validTill: "31 Jan 2027",
    points: [
      "Take 43% off the 200976 Aviator Spring Hinge Eyeglasses.",
      "The price drops from $29.95 to $17.",
      "Flexible spring hinges make long wear more comfortable.",
      "Works with prescription lenses.",
    ],
  },
  {
    id: "glasseslit8",
    topLabel: "FLAT",
    mainValue: "43%",
    offText: "OFF",
    title: "GlassesLit Discount Code: 43% Off Browline Eyeglasses",
    description: "Elevate your everyday style with classic browline frames.",
    verified: "",
    userType: "All Users",
    validTill: "31 Jan 2027",
    points: [
      "Get 43% off the 100404 Browline Spring Hinge Eyeglasses.",
      "Pay only $17 instead of $29.95.",
      "A classic browline look combined with flexible spring hinges.",
      "A good fit for work, school, or daily wear.",
    ],
  },
  {
    id: "glasseslit9",
    topLabel: "SAVE",
    mainValue: "43%",
    offText: "OFF",
    title: "GlassesLit Coupon Code: Save 43% on Square Sunglasses",
    description: "Shield your eyes while saving on stylish sunglasses.",
    verified: "",
    userType: "All Users",
    validTill: "31 Jan 2027",
    points: [
      "Take 43% off the 400249 Square Sunglasses.",
      "The price drops from $29.95 to $17.",
      "A modern square shape suits many face shapes.",
      "A good option for everyday outdoor wear.",
    ],
  },
  {
    id: "glasseslit10",
    topLabel: "SAVE",
    mainValue: "43%",
    offText: "OFF",
    title: "GlassesLit Voucher Code: Save 43% on Rectangle Eyeglasses",
    description: "Stay comfortable every day with discounted rectangle frames.",
    verified: "",
    userType: "All Users",
    validTill: "31 Jan 2027",
    points: [
      "Get 43% off the 200968 Rectangle Spring Hinges Eyeglasses.",
      "Pay $17 rather than $29.95.",
      "Flexible spring hinges help the frames fit comfortably.",
      "Works with prescription or blue-light lenses.",
    ],
  },
  {
    id: "glasseslit11",
    topLabel: "SAVE",
    mainValue: "43%",
    offText: "OFF",
    title: "GlassesLit Deals: Save 43% on Cateye Collection",
    description: "Find fashionable cateye styles at a single low price.",
    verified: "",
    userType: "All Users",
    validTill: "31 Jan 2027",
    points: [
      "Take 43% off selected Cateye Spring Hinge Eyeglasses.",
      "Featured styles cost $17 instead of $29.95.",
      "The promotion includes several new arrivals.",
      "Shop trendy designs while supplies last.",
    ],
  },
  {
    id: "glasseslit12",
    topLabel: "FLAT",
    mainValue: "43%",
    offText: "OFF",
    title: "GlassesLit Offers: 43% Off New Spring Hinge Frames",
    description: "Check out new eyewear arrivals at strong discounts.",
    verified: "",
    userType: "All Users",
    validTill: "31 Jan 2027",
    points: [
      "Take 43% off selected new spring hinge eyeglasses.",
      "Most featured styles drop from $29.95 to $17.",
      "Pick from cateye, geometric, rectangle, aviator, and browline designs.",
      "The New Year sale runs while featured styles are in stock.",
    ],
  },
];
