import { products } from "@/data/landing";
import { AffiliateLink } from "@/components/AffiliateLink";

export function Products() {
  return (
    <section id="products" className="scroll-mt-20 bg-[#f0fdfa] px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold text-stone-900 sm:text-4xl">
          Product lines to explore
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-stone-600">
          Overview only — pricing, bundles, and promos change on the retailer. Confirm everything on
          the store before you buy.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {products.map((p) => (
            <article
              key={p.id}
              className="flex flex-col rounded-2xl border border-teal-100 bg-white p-6 shadow-sm"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                {p.highlight}
              </span>
              <h3 className="mt-2 text-xl font-bold text-stone-900">{p.name}</h3>
              <p className="mt-2 text-sm text-stone-600">{p.tagline}</p>
              <p className="mt-4 text-sm font-medium text-stone-800">{p.priceFrom}</p>
              <div className="mt-6 mt-auto pt-4">
                <AffiliateLink className="w-full">Buy / view details</AffiliateLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
