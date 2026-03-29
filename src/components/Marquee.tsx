import { marqueeItems } from "@/data/landing";

export function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems];
  return (
    <div className="border-b border-teal-100 bg-gradient-to-r from-teal-700 to-[#0f766e] py-2.5 text-white">
      <div className="relative overflow-hidden">
        <div className="flex w-max shrink-0 animate-marquee whitespace-nowrap text-xs font-medium tracking-wide sm:text-sm">
          {doubled.map((item, i) => (
            <span key={i} className="mx-8 flex shrink-0 items-center gap-2">
              <span aria-hidden>🐾</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
