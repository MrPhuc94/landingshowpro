import { faqs } from "@/data/landing";

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-stone-100 bg-[#faf8f5] px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-bold text-stone-900 sm:text-4xl">
          Frequently asked questions
        </h2>
        <div className="mt-10 space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="faq-details rounded-xl border border-stone-200 bg-white px-5 py-1 shadow-sm open:shadow-md"
            >
              <summary className="cursor-pointer list-none py-4 font-semibold text-stone-900 marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-2">
                  {item.q}
                  <span
                    className="faq-chevron inline-block text-teal-600 transition-transform duration-200"
                    aria-hidden
                  >
                    ▼
                  </span>
                </span>
              </summary>
              <p className="border-t border-stone-100 pb-4 pt-2 text-sm leading-relaxed text-stone-600">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
