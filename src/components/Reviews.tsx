import { featuredReview } from "@/data/landing";

function Stars({ n }: { n: number }) {
  return (
    <span className="text-amber-500" aria-label={`${n} out of 5 stars`}>
      {"★".repeat(n)}
      <span className="text-stone-300">{"★".repeat(5 - n)}</span>
    </span>
  );
}

export function Reviews() {
  const r = featuredReview;
  return (
    <section id="my-review" className="scroll-mt-20 bg-white px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-teal-700">
          Personal review
        </p>
        <h2 className="mt-2 text-center text-3xl font-bold leading-tight text-stone-900 sm:text-4xl">
          {r.title}
        </h2>
        <div className="mt-6 flex flex-col items-center gap-2 border-b border-stone-200 pb-8 text-center sm:flex-row sm:justify-center sm:gap-4 sm:text-left">
          <Stars n={r.rating} />
          <span className="hidden text-stone-300 sm:inline">·</span>
          <div className="text-sm text-stone-600">
            <span className="font-semibold text-stone-900">{r.author}</span>
            <span className="mx-2 text-stone-300">·</span>
            <span>{r.updated}</span>
          </div>
        </div>
        <p className="mt-6 text-sm italic leading-relaxed text-stone-500">{r.role}</p>
        <p className="mt-6 text-base leading-[1.75] text-stone-700">{r.intro}</p>

        {r.sections.map((section) => (
          <div key={section.heading} className="mt-10">
            <h3 className="text-xl font-bold text-stone-900">{section.heading}</h3>
            {section.paragraphs.map((p, i) => (
              <p key={`${section.heading}-${i}`} className="mt-4 text-base leading-[1.75] text-stone-700">
                {p}
              </p>
            ))}
          </div>
        ))}

        <div className="mt-12 overflow-hidden rounded-2xl border border-stone-200 bg-[#faf8f5] shadow-sm">
          <p className="border-b border-stone-200 bg-teal-50 px-4 py-3 text-sm font-semibold text-teal-900">
            At-a-glance comparison (my experience)
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-white text-xs uppercase tracking-wide text-stone-500">
                  <th className="px-4 py-3 font-semibold">Criterion</th>
                  <th className="px-4 py-3 font-semibold">What I tried before</th>
                  <th className="px-4 py-3 font-semibold">Stainless fountain</th>
                </tr>
              </thead>
              <tbody>
                {r.comparisonRows.map((row) => (
                  <tr key={row.criterion} className="border-b border-stone-100 last:border-0">
                    <td className="px-4 py-3 font-medium text-stone-900">{row.criterion}</td>
                    <td className="px-4 py-3 text-stone-600">{row.before}</td>
                    <td className="px-4 py-3 text-stone-700">{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
