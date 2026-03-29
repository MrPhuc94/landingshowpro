/**
 * URL affiliate — đặt trong .env.local:
 * NEXT_PUBLIC_AFFILIATE_URL=https://doi-tac.com/?ref=ban
 */
export function getAffiliateUrl(): string {
  const url = process.env.NEXT_PUBLIC_AFFILIATE_URL?.trim();
  if (url) return url;
  return "https://www.kittyspout.com/";
}

export function affiliateRel(): string {
  return "noopener noreferrer sponsored";
}
