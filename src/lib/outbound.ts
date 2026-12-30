/** Add UTM parameters to provider links so referrals are provable (audit K6). */
export function withUtm(url: string, campaign: string): string {
  try {
    const parsed = new URL(url);
    if (!/^https?:$/.test(parsed.protocol)) return url;
    if (!parsed.searchParams.has("utm_source")) parsed.searchParams.set("utm_source", "finland-experience");
    if (!parsed.searchParams.has("utm_medium")) parsed.searchParams.set("utm_medium", "referral");
    if (!parsed.searchParams.has("utm_campaign")) parsed.searchParams.set("utm_campaign", campaign.slice(0, 80));
    return parsed.toString();
  } catch {
    return url;
  }
}
