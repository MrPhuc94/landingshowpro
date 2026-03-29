import { AffiliateLink } from "@/components/AffiliateLink";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-900 px-4 py-12 text-stone-300 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-lg font-bold text-white">
              MeowFlow<span className="text-teal-400">.</span>
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-stone-400">
              This is an editorial landing page, not a checkout. Purchases happen on the partner
              store. Some links may be affiliate links (marked with rel=&quot;sponsored&quot;).
            </p>
          </div>
          <AffiliateLink className="!bg-teal-500 hover:!bg-teal-400">Go to partner store</AffiliateLink>
        </div>
        <p className="mt-10 border-t border-stone-700 pt-8 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} MeowFlow. UX references commercial cat-fountain retailers.
        </p>
      </div>
    </footer>
  );
}
