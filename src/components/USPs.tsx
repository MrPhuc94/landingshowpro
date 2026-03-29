import { usps } from "@/data/landing";

export function USPs() {
  return (
    <section id="benefits" className="scroll-mt-20 bg-white px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold text-stone-900 sm:text-4xl">
          Why consider a cat fountain?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-stone-600">
          Common strengths of stainless, filtered fountains — especially if you are tired of stale
          bowls and picky drinkers.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {usps.map((u) => (
            <div
              key={u.title}
              className="rounded-2xl border border-stone-100 bg-[#faf8f5] p-6 shadow-sm transition hover:border-teal-200 hover:shadow-md"
            >
              <h3 className="text-lg font-semibold text-stone-900">{u.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{u.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
