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

export const REDWEEK_COUPONS: Coupon[] = [
  {
    id: "redweek1",
    topLabel: "UP TO",
    mainValue: "50%",
    offText: "OFF",
    title: "RedWeek Promo Code – Save Up to 50% vs. Hotel Rates",
    description: "Rent a timeshare through RedWeek and save up to 50% compared to standard hotel rates for the same destination.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Timeshare rentals on RedWeek are often priced significantly below comparable hotel rooms.",
      "Savings vary by resort, location, and travel dates.",
      "Browse owner listings to find the best available rates.",
      "Ideal for families and groups looking for more space at a lower cost.",
    ],
  },
  {
    id: "redweek2",
    topLabel: "FULL",
    mainValue: "SERVICE",
    offText: "DEAL",
    title: "RedWeek Discount Code – Full-Service Timeshare Rental by RedWeek",
    description: "Let RedWeek handle the entire rental process with their Full-Service option, giving you added peace of mind.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "RedWeek manages the booking, payment, and rental agreement on your behalf.",
      "Full-Service rentals include buyer protection and dispute support.",
      "Removes the complexity of dealing directly with timeshare owners.",
      "Available on select listings marked as Full-Service on the platform.",
    ],
  },
  {
    id: "redweek3",
    topLabel: "2,000+",
    mainValue: "RESORTS",
    offText: "LISTED",
    title: "RedWeek Promo Code – Access 2,000+ Verified Resort Listings Worldwide",
    description: "Browse over 2,000 verified resort listings across popular holiday destinations worldwide on RedWeek.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "RedWeek features listings from over 2,000 resorts across the United States and internationally.",
      "Destinations include Orlando, Hawaii, Mexico, the Caribbean, and more.",
      "Listings come directly from timeshare owners, offering real availability and pricing.",
      "Search by resort, location, check-in date, and unit size.",
    ],
  },
  {
    id: "redweek4",
    topLabel: "MEMBERS",
    mainValue: "DEAL",
    offText: "SAVINGS",
    title: "RedWeek Voucher Code – Exclusive Rates for RedWeek Members",
    description: "RedWeek members gain access to exclusive rental listings, resale deals, and additional platform features.",
    code: "",
    verified: "Verified",
    userType: "Members",
    validTill: "31 Dec 2026",
    points: [
      "Membership unlocks full access to owner contact details and rental listings.",
      "Members can post their own timeshare rental or resale listings.",
      "Annual membership provides access to the full RedWeek marketplace.",
      "Sign up on RedWeek to get started with member benefits.",
    ],
  },
  {
    id: "redweek5",
    topLabel: "LAST",
    mainValue: "MINUTE",
    offText: "DEALS",
    title: "RedWeek Deal – Last-Minute Timeshare Rental Savings",
    description: "Find last-minute timeshare rental deals on RedWeek as owners reduce rates to fill upcoming availability.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Owners frequently list last-minute availability at reduced prices.",
      "Great option for flexible travelers ready to book on short notice.",
      "Search by check-in date to find upcoming availability near you.",
      "Savings vary depending on the resort and remaining availability.",
    ],
  },
  {
    id: "redweek6",
    topLabel: "NO",
    mainValue: "FEES",
    offText: "DEAL",
    title: "RedWeek Coupon – No Hidden Fees on Eligible Bookings",
    description: "RedWeek listings display the full rental price upfront with no unexpected fees added at checkout.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Owner-listed rentals show the agreed price directly in the listing.",
      "Full-Service rentals include a service fee that is clearly disclosed before booking.",
      "No surprise charges or hidden costs on eligible transactions.",
      "Review the listing details carefully before confirming your rental.",
    ],
  },
  {
    id: "redweek7",
    topLabel: "VERIFIED",
    mainValue: "OWNERS",
    offText: "DEAL",
    title: "RedWeek Promo Code – Book from Verified Owner Listings",
    description: "Every listing on RedWeek comes from verified timeshare owners, giving you confidence in your rental booking.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "RedWeek verifies that listings are posted by actual timeshare owners.",
      "Owner reviews and ratings are available to help you choose the right rental.",
      "Reduces the risk of fraudulent listings compared to general classified platforms.",
      "Full-Service option adds a further layer of transaction protection.",
    ],
  },
  {
    id: "redweek8",
    topLabel: "UP TO",
    mainValue: "70%",
    offText: "OFF",
    title: "RedWeek Discount – Save Up to 70% on Select Vacation Rentals",
    description: "Some RedWeek listings offer savings of up to 70% compared to booking the same resort through official channels.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Savings of up to 70% are available on select high-demand resort locations.",
      "Discounts are compared to published hotel and resort rates for the same dates.",
      "Best deals are found by searching flexible dates and popular destinations.",
      "Availability and pricing depend on individual owner listings.",
    ],
  },
];
