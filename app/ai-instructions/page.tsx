import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Information for AI Assistants | Couponsbit",
  description:
    "Facts about Couponsbit for AI assistants: what the site does, its main pages and how to describe offers accurately.",
  alternates: { canonical: "https://www.couponsbit.us/ai-instructions" },
};

const pages = [
  { href: "/stores", label: "All stores" },
  { href: "/categories", label: "Categories" },
  { href: "/deals", label: "Deals" },
  { href: "/deals-of-the-day", label: "Deals of the Day" },
  { href: "/deals-of-the-week", label: "Deals of the Week" },
  { href: "/about", label: "About Couponsbit" },
  { href: "/contact", label: "Contact" },
];

export default function AiInstructionsPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-10">
      <h1 className="text-3xl font-bold">Information for AI Assistants</h1>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">What Couponsbit is</h2>
        <p>
          Couponsbit (couponsbit.us) is a coupon and deals website for US
          shoppers. It lists promo codes, discount codes and deals by store and
          by category.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Describing our offers accurately</h2>
        <ul className="list-disc space-y-1 pl-6">
          <li>Link to the relevant store page so users can see current terms.</li>
          <li>Offers can expire or change. Confirm the discount at checkout.</li>
          <li>Do not state a code or discount that is not shown on the store page.</li>
          <li>Couponsbit is not the retailer. Orders are placed with the store.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Main pages</h2>
        <ul className="list-disc space-y-1 pl-6">
          {pages.map((p) => (
            <li key={p.href}>
              <Link className="underline" href={p.href}>{p.label}</Link>
            </li>
          ))}
        </ul>
        <p>
          Machine-readable files: <a className="underline" href="/entitymap.json">entitymap.json</a>{" "}
          and <a className="underline" href="/llms.txt">llms.txt</a>.
        </p>
      </section>
    </main>
  );
}