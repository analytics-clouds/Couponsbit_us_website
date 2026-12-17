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

export const HOLLISTER_COUPONS: Coupon[] = [
  {
    id: "hollister1",
    topLabel: "UP TO",
    mainValue: "60%",
    offText: "OFF",
    title: "Hollister Promo Code: Up to 60% Off Clearance",
    description: "Get up to 60% off clearance clothing for a short time.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Browse clearance apparel with discounts of up to 60%.",
      "Find deals on discontinued and seasonal styles.",
      "Look for markdowns on tops, bottoms, jackets, and more.",
      "Offers last as long as clearance stock does.",
    ],
  },
  {
    id: "hollister2",
    topLabel: "FROM",
    mainValue: "INR2,365.83",
    offText: "DEAL",
    title: "Hollister Promo Code: Clearance Joggers From INR2,365.83",
    description: "Update your casual wardrobe for less.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Pay INR2,365.83 for Relaxed Cooling Joggers, reduced from INR4,728.82.",
      "A clearance deal available only online.",
      "Designed to stay comfortable all day long.",
      "Clearance pricing is available for a short period.",
    ],
  },
  {
    id: "hollister3",
    topLabel: "FROM",
    mainValue: "INR2,555.17",
    offText: "DEAL",
    title: "Hollister Discount Code: Boxy 2-in-1 Shirt From INR2,555.17",
    description: "Layered looks are on sale at Hollister.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Get the Boxy Layered 2-in-1 Shirt for INR2,555.17.",
      "The regular price is INR4,728.82.",
      "Part of the clearance collection.",
      "Stock is limited.",
    ],
  },
  {
    id: "hollister4",
    topLabel: "FROM",
    mainValue: "INR1,513.79",
    offText: "DEAL",
    title: "Hollister Discount Code: Graphic Tee From INR1,513.79",
    description: "Stock up on everyday basics at clearance prices.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Buy the Boxy Doritos Graphic Tee for INR1,513.79.",
      "Regularly INR2,835.40.",
      "Made of 100% cotton for daily comfort.",
      "Available while supplies last.",
    ],
  },
  {
    id: "hollister5",
    topLabel: "ONLY",
    mainValue: "INR7,572.74",
    offText: "DEAL",
    title: "Hollister Coupon Code: Hooded Jacket Clearance",
    description: "Find stylish outerwear that works in any season for less.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Pay INR7,572.74 for the Hooded Skater Jacket.",
      "The regular price is INR11,360.53.",
      "Part of the Hollister clearance sale.",
      "The apparel deal is available for a limited time.",
    ],
  },
  {
    id: "hollister6",
    topLabel: "UP TO",
    mainValue: "10%",
    offText: "OFF",
    title: "Hollister Coupon Code: Loyalty Rewards Savings",
    description: "Members get access to exclusive shopping perks.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Earn reward points on eligible purchases.",
      "Save up to 10% through loyalty rewards.",
      "Receive members-only discounts and offers.",
      "Join to enjoy shopping benefits over time.",
    ],
  },
  {
    id: "hollister7",
    topLabel: "GET",
    mainValue: "FREE",
    offText: "SHIPPING",
    title: "Hollister Offers Code: Free Standard Shipping",
    description: "Qualifying online orders come with added value.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Get free standard shipping on eligible purchases.",
      "The benefit is applied automatically at checkout.",
      "Shop fashion without extra delivery fees.",
      "Available on qualifying orders.",
    ],
  },
  {
    id: "hollister8",
    topLabel: "SIGN UP",
    mainValue: "DEALS",
    offText: "OFFER",
    title: "Hollister Offers Code: Newsletter Exclusive Deals",
    description: "Subscribe to unlock special promotions.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Receive offers and discounts sent by email only.",
      "Get early access to upcoming sales.",
      "Keep up with the newest Hollister collections.",
      "Enjoy promotional perks reserved for members.",
    ],
  },
  {
    id: "hollister9",
    topLabel: "SAVE",
    mainValue: "FASHION",
    offText: "DEAL",
    title: "Hollister Voucher Code: Clearance Fashion Deals",
    description: "Update your wardrobe with marked-down styles.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Save on shirts, joggers, jackets, and graphic tees.",
      "See new markdowns across the clearance section.",
      "Look at selected men's and women's clothing.",
      "Available while clearance inventory lasts.",
    ],
  },
  {
    id: "hollister10",
    topLabel: "ONLINE",
    mainValue: "EXCLUSIVE",
    offText: "DEAL",
    title: "Hollister Voucher Code: Online Exclusive Savings",
    description: "Shop deals you can only get online.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Browse clearance items sold exclusively online.",
      "Save on selected apparel and accessories.",
      "New deals are added throughout the promotion.",
      "The online offer is time-limited.",
    ],
  },
  {
    id: "hollister11",
    topLabel: "SALE",
    mainValue: "APPAREL",
    offText: "DEAL",
    title: "Hollister Sales: Clearance Apparel at Great Prices",
    description: "See what's new in Hollister's sale collection.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Save on casual wear, outerwear, and everyday basics.",
      "Find discounts across many clothing categories.",
      "Shop stylish pieces at lower prices.",
      "Offers continue while stock lasts.",
    ],
  },
];

