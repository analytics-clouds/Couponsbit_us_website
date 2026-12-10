export interface Coupon {
  id: string;
  topLabel: string;
  mainValue: string;
  offText: string;
  valueFontClass: string;
  title: string;
  description: string;
  code: string;
  verified: string;
  userType: string;
  validTill: string;
  points: string[];
}

export const OUTLN_COUPONS: Coupon[] = [
  {
    id: "outln2",
    topLabel: "Christmas Sale",
    mainValue: "20%",
    offText: "OFF",
    valueFontClass: "text-[24px] sm:text-5xl",
    title: "OutIn Promo Code: Save 20% on Coffee Machines",
    description: "Make your holiday coffee upgrade more affordable with 20% off selected OutIn coffee machines during the Christmas sale.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Take 20% off selected coffee machines as part of the Christmas promotion.",
      "Browse portable espresso makers built for easy coffee preparation.",
      "Place your order before the year-end sale wraps up.",
      "Refresh your coffee setup while paying less than the regular price.",
    ],
  },
  {
    id: "outln3",
    topLabel: "Gift Sets",
    mainValue: "29%",
    offText: "OFF",
    valueFontClass: "text-[24px] sm:text-5xl",
    title: "OutIn Promo Code: Up to 29% Off Gift Sets",
    description: "Check off your Christmas list with discounted OutIn coffee gift sets, with savings that vary by bundle.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Save up to 29% on selected OutIn gift sets.",
      "Pick up the Grind & Brew Gift Set for $297.49, a 26% savings.",
      "Choose the Mino Festive Gift Set for $237.99 at 21% off.",
      "Compare holiday bundles to find a fit for the coffee fan on your list.",
    ],
  },
  {
    id: "outln4",
    topLabel: "Accessories",
    mainValue: "20%",
    offText: "OFF",
    valueFontClass: "text-[24px] sm:text-5xl",
    title: "OutIn Discount Code: Up to 20% Off Accessories",
    description: "Round out your portable coffee kit with Christmas savings on selected OutIn accessories.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Get 15% off selected accessories during the holiday promotion.",
      "Order the OutIn Mino Basket Plus for $35.99 and save 20%.",
      "Grab the OutIn LattoGo S for $47.99 at 20% off.",
      "Add handy extras to your travel coffee gear for less.",
    ],
  },
  {
    id: "outln5",
    topLabel: "Holiday Deal",
    mainValue: "21%",
    offText: "OFF",
    valueFontClass: "text-[24px] sm:text-5xl",
    title: "OutIn Discount Code: Save 21% on the Nano 2 Festive Gift Set",
    description: "Surprise a coffee lover this season with the OutIn Nano 2 Festive Gift Set at a reduced price.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Buy the Nano 2 Festive Gift Set for $212.49.",
      "Keep 21% in your pocket compared with the regular price.",
      "Consider a holiday-themed present from OutIn's coffee lineup.",
      "Gift it to someone who likes making coffee on the go.",
    ],
  },
  {
    id: "outln6",
    topLabel: "Holiday Deal",
    mainValue: "29%",
    offText: "OFF",
    valueFontClass: "text-[24px] sm:text-5xl",
    title: "OutIn Coupon Code: Save 29% on the Mino Traveler Gift Set",
    description: "Shop the OutIn Mino Traveler Gift Set at a lower holiday price.",
    code: "",
    verified: "Verified",
    userType: "All Users",
    validTill: "31 Dec 2026",
    points: [
      "Pay $224.99 for the Mino Traveler Gift Set.",
      "Get 29% off its regular price.",
      "Treat a coffee enthusiast to a travel-friendly gift option.",
      "Order before the Christmas promotion ends.",
    ],
  },
  {
    id: "outln7",
    topLabel: "Military Offer",
    mainValue: "20%",
    offText: "OFF",
    valueFontClass: "text-[24px] sm:text-5xl",
    title: "OutIn Coupon Code: 20% Military Discount",
    description: "OutIn thanks the military community with a 20% discount for service members and their families.",
    code: "",
    verified: "Verified",
    userType: "Military",
    validTill: "31 Dec 2026",
    points: [
      "Active-duty service members who qualify can save 20%.",
      "The program also covers veterans and reservists.",
      "Immediate family members are eligible for the discount, too.",
      "The offer is a way to recognize military service and dedication.",
    ],
  },
  {
    id: "outln8",
    topLabel: "Medical Offer",
    mainValue: "20%",
    offText: "OFF",
    valueFontClass: "text-[24px] sm:text-5xl",
    title: "OutIn Promo Code: 20% Medical Discount",
    description: "Healthcare professionals can pay less for their coffee gear through the OutIn Medical Discount Program.",
    code: "",
    verified: "Verified",
    userType: "Healthcare",
    validTill: "31 Dec 2026",
    points: [
      "Save 20% by using the medical discount program.",
      "The offer is intended for people in the medical community.",
      "Apply your savings to eligible OutIn products.",
      "The benefit acknowledges the work healthcare professionals do.",
    ],
  },
  {
    id: "outln9",
    topLabel: "Student Offer",
    mainValue: "15%",
    offText: "OFF",
    valueFontClass: "text-[24px] sm:text-5xl",
    title: "OutIn Discount Code: 15% Off for Students",
    description: "Verify your student status to receive 15% off OutIn products.",
    code: "",
    verified: "Verified",
    userType: "Students",
    validTill: "31 Dec 2026",
    points: [
      "Complete student verification to qualify for the 15% discount.",
      "Sign up with your student email address and country.",
      "Get a personal discount code once you're verified.",
      "Enter the code at checkout to apply your savings.",
    ],
  },
];
