import Image from "next/image";
import { AffiliateLink } from "@/components/AffiliateLink";
import { affiliateRel, getAffiliateUrl } from "@/lib/affiliate";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#faf8f5] px-4 pb-16 pt-10 sm:px-6 lg:pb-24 lg:pt-16">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <p className="mb-3 inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
            Cat water fountain
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl lg:text-[3.25rem]">
            Clean, flowing water — so cats drink more and you worry less
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-600">
            This page is inspired by the shopping experience of brands like{" "}
            <a
              href={getAffiliateUrl()}
              className="text-[#0f766e] underline-offset-2 hover:underline"
              target="_blank"
              rel={affiliateRel()}
            >
              KittySpout
            </a>
            : stainless construction, filtration, and a calm, whisker-friendly design. Buy
            through the retailer using the affiliate links below.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <AffiliateLink>Shop the deal</AffiliateLink>
            <a
              href="#my-review"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#0f766e] bg-white px-6 py-3 text-sm font-semibold text-[#0f766e] transition hover:bg-teal-50"
            >
              Read my review
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-stone-500">
            <li className="flex items-center gap-2">
              <span className="text-teal-600">✓</span> Checkout &amp; support on the merchant site
            </li>
            <li className="flex items-center gap-2">
              <span className="text-teal-600">✓</span> Returns &amp; warranties per seller policy
            </li>
          </ul>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-teal-200/60 to-amber-100/80 blur-2xl" />
          <div className="relative h-full min-h-[320px] overflow-hidden rounded-3xl border border-stone-200/80 shadow-xl sm:min-h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&q=80"
              alt="Relaxed cat — illustration for pet wellness content"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-stone-900/80 to-transparent p-6 text-white">
              <p className="text-sm font-medium">Better hydration supports kidneys &amp; urinary health</p>
              <p className="mt-1 text-xs text-white/80">
                Stock photo — see the merchant for exact product imagery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
