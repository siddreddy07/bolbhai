// Where the website lives, for links in search results and social previews.
// X, WhatsApp and Instagram fetch the share picture from this address, so it must be the public one:
// NEXT_PUBLIC_SITE_URL if set, else the production address Vercel gives the build, else localhost.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")

export const SITE_NAME = "BolBhai"
export const SITE_TITLE = "BolBhai: Voice Billing Web App"
export const SITE_DESCRIPTION =
  "Say the order in English and BolBhai writes the invoice. Stock, sales and khata (ledger) in one place for shopkeepers and wholesalers."

// the pages search engines may list (the dashboard and invoice pages are private)
export const PUBLIC_PAGES = [
  "/",
  "/about",
  "/contact",
  "/get-started",
  "/privacy",
  "/terms",
]
