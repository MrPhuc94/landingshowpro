import { AffiliateLink } from "@/components/AffiliateLink";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#faf8f5]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="text-lg font-bold tracking-tight text-stone-900">
          MeowFlow<span className="text-[#0f766e]">.</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-stone-600 md:flex">
          <a href="#benefits" className="hover:text-stone-900">
            Benefits
          </a>
          <a href="#products" className="hover:text-stone-900">
            Picks
          </a>
          <a href="#my-review" className="hover:text-stone-900">
            My review
          </a>
          <a href="#faq" className="hover:text-stone-900">
            FAQ
          </a>
          <a
            href="#exclusive-offer"
            className="rounded-full bg-amber-100 px-3 py-1 text-amber-950 hover:bg-amber-200"
          >
            15% off
          </a>
        </nav>
        <AffiliateLink variant="primary" className="!px-4 !py-2 text-xs sm:text-sm">
          View deal
        </AffiliateLink>
      </div>
    </header>
  );
}
