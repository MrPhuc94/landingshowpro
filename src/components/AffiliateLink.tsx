import { affiliateRel, getAffiliateUrl } from "@/lib/affiliate";

type Props = {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
};

export function AffiliateLink({
  children,
  className = "",
  variant = "primary",
}: Props) {
  const href = getAffiliateUrl();
  const base =
    variant === "primary"
      ? "inline-flex items-center justify-center rounded-full bg-[#0f766e] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d9488]"
      : variant === "secondary"
        ? "inline-flex items-center justify-center rounded-full border-2 border-[#0f766e] bg-white px-6 py-3 text-sm font-semibold text-[#0f766e] transition hover:bg-teal-50"
        : "font-semibold text-[#0f766e] underline-offset-4 hover:underline";

  return (
    <a
      href={href}
      target="_blank"
      rel={affiliateRel()}
      className={`${base} ${className}`.trim()}
    >
      {children}
    </a>
  );
}
