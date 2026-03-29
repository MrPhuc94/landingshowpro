/**
 * Affiliate destination — default KittySpout path. Override in .env.local:
 * NEXT_PUBLIC_AFFILIATE_URL=https://www.kittyspout.com/NG00109
 */
export function getAffiliateUrl(): string {
  const url = process.env.NEXT_PUBLIC_AFFILIATE_URL?.trim();
  if (url) return url;
  return "https://www.kittyspout.com/NG00109";
}

export function affiliateRel(): string {
  return "noopener noreferrer sponsored";
}
