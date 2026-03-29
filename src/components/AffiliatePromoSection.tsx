import { AffiliateLink } from "@/components/AffiliateLink";

export function AffiliatePromoSection() {
  return (
    <section
      id="exclusive-offer"
      className="scroll-mt-20 border-y-2 border-amber-400/80 bg-gradient-to-r from-amber-50 via-white to-teal-50 px-4 py-10 sm:px-6 sm:py-12"
      aria-labelledby="affiliate-promo-heading"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-100/90 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-900 shadow-sm">
          <span aria-hidden>✦</span>
          15% off
          <span aria-hidden>✦</span>
        </p>
        <h2
          id="affiliate-promo-heading"
          className="mt-4 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
        >
          Exclusive offer for readers
        </h2>
        <p className="mt-3 text-base leading-relaxed text-stone-600 sm:text-lg">
          <strong className="font-semibold text-stone-800">Click the link below</strong> to open the
          partner store with your discount. You should see{" "}
          <strong className="font-semibold text-teal-800">15% off</strong> applied at checkout when the
          promotion is active.
        </p>
        <div className="mt-8">
          <AffiliateLink className="!px-10 !py-4 text-base shadow-lg shadow-teal-900/15 ring-2 ring-amber-400/60 ring-offset-2 ring-offset-amber-50 hover:ring-amber-500">
            Get 15% off — open store
          </AffiliateLink>
        </div>
        <p className="mt-6 text-xs leading-relaxed text-stone-500">
          Final price and eligibility are set by the merchant. If the code or automatic discount does
          not appear, check the retailer&apos;s terms or contact their support.
        </p>
      </div>
    </section>
  );
}
