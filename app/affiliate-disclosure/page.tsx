import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Affiliate Disclosure | Couponsbit",
  description: "Learn how Couponsbit earns commissions through affiliate links, at no extra cost to you.",
};

export default function AffiliateDisclosurePage() {
  return (
    <main className="min-h-screen bg-white py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-black text-black mb-6">Affiliate Disclosure</h1>
        <div className="prose text-gray-700 text-sm leading-relaxed space-y-4">
          <p>
            Couponsbit participates in affiliate programs. This means that when you click on certain links on our site and make a purchase, we may earn a commission — at no extra cost to you.
          </p>
          <p>
            These commissions help us keep the site free and cover the cost of researching and publishing deals. We only link to stores and products we believe are relevant and useful to our readers.
          </p>
          <p>
            Affiliate relationships do not influence which deals we feature or how we present them. We do not receive payment to list specific offers, and commissions are not guaranteed on every click or purchase.
          </p>
          <p>
            If you have any questions about our affiliate relationships, please{" "}
            <Link href="/contact" className="text-[#056bfa] underline hover:no-underline">contact us</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
