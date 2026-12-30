import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseHostname = supabaseUrl ? new URL(supabaseUrl).hostname : null;

/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        // Legacy non-ASCII slug, renamed to matildanjarvi-cabins.
        source: "/:locale/accommodations/matildanjärvi-cabins",
        destination: "/:locale/accommodations/matildanjarvi-cabins",
        permanent: true,
      },
      {
        source: "/:locale/accommodations/matildanj%C3%A4rvi-cabins",
        destination: "/:locale/accommodations/matildanjarvi-cabins",
        permanent: true,
      },
      // Invented stays removed from publication 2026-12-30 (Phase 1).
      ...["aland-seaside-cottage", "hanko-villa", "southeast-cottage"].map((slug) => ({
        source: `/:locale/accommodations/${slug}`,
        destination: "/:locale/accommodations",
        permanent: true,
      })),
      {
        // Rosala Viking Centre was published under a misleading Naantali slug.
        source: "/:locale/experiences/viking-island-naantali",
        destination: "/:locale/experiences/rosala-viking-centre",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  images: {
    // OpenNext on Cloudflare does not provide Next.js's default image optimizer.
    // Load approved remote photos directly so the carousel does not depend on /_next/image.
    unoptimized: true,
    // Next.js caps remotePatterns at 50 entries (the Supabase host below is
    // the 50th when configured), so this list covers every image host used
    // in src/data plus common CMS image hosts. Keep it in sync when adding
    // provider images from a new host.
    remotePatterns: [
      { protocol: "https", hostname: "cdn-datahub.visitfinland.com" },
      { protocol: "https", hostname: "cdn.johku.com" },
      { protocol: "https", hostname: "cdn.prod.website-files.com" },
      { protocol: "https", hostname: "commons.wikimedia.org" },
      { protocol: "https", hostname: "*.clvaw-cdnwnd.com" },
      { protocol: "https", hostname: "finnmarksauna.com" },
      { protocol: "https", hostname: "flopshots.1g.fi" },
      { protocol: "https", hostname: "hovimakicamping.fi" },
      { protocol: "https", hostname: "i0.wp.com" },
      { protocol: "https", hostname: "images.bookvisit.com" },
      { protocol: "https", hostname: "images.squarespace-cdn.com" },
      { protocol: "https", hostname: "kohteet.visitsalo.fi" },
      { protocol: "https", hostname: "ksg.fi" },
      { protocol: "https", hostname: "launokorpi.com" },
      { protocol: "https", hostname: "le-de.cdn-website.com" },
      { protocol: "https", hostname: "mathildedal.fi" },
      { protocol: "https", hostname: "meriteijobikepark.com" },
      { protocol: "https", hostname: "nestekaasuturku.fi" },
      { protocol: "https", hostname: "raisio.fi" },
      { protocol: "https", hostname: "rosala.fi" },
      { protocol: "https", hostname: "sfc-raisio.fi" },
      { protocol: "https", hostname: "sfcmussalo.fi" },
      { protocol: "https", hostname: "sfcturku.fi" },
      { protocol: "https", hostname: "static.wixstatic.com" },
      { protocol: "https", hostname: "tapahtumat.salo.fi" },
      { protocol: "https", hostname: "teollisuusperintoreitti.fi" },
      { protocol: "https", hostname: "thumb.wikimedia.org" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "visitmathildedal.fi" },
      { protocol: "https", hostname: "*.visitmathildedal.fi" },
      { protocol: "https", hostname: "visitnaantali.com" },
      { protocol: "https", hostname: "visitsalo.fi" },
      { protocol: "https", hostname: "visitvuohensaari.fi" },
      { protocol: "https", hostname: "www.alastarocircuit.fi" },
      { protocol: "https", hostname: "www.bengtskar.fi" },
      { protocol: "https", hostname: "www.dbhostel.fi" },
      { protocol: "https", hostname: "www.erih.net" },
      { protocol: "https", hostname: "www.kruuvanmokit.fi" },
      { protocol: "https", hostname: "www.lomalaperla.com" },
      { protocol: "https", hostname: "www.solliden.fi" },
      { protocol: "https", hostname: "www.storfinnhova.com" },
      { protocol: "https", hostname: "www.teijonmasuuni.fi" },
      { protocol: "https", hostname: "www.visitfinland.com" },
      { protocol: "https", hostname: "www.visitkimitoon.fi" },
      { protocol: "https", hostname: "www.ylostalo.fi" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "cdn.sanity.io" },
      ...(supabaseHostname ? [{ protocol: "https", hostname: supabaseHostname }] : []),
    ],
  },
};

export default withNextIntl(nextConfig);
