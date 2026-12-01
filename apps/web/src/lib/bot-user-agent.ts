/**
 * Crawler / preview-fetcher detection for analytics.
 *
 * About half the rows `AnalyticsEvent` received in late 2026 came from
 * crawlers (search engines, AI indexers, link-preview fetchers, headless
 * scrapers). They inflated the admin dashboards and kept the database busy
 * for nothing, so both analytics sinks drop them before the write.
 *
 * Deliberately a plain substring list, not a full bot database: it only has
 * to catch user agents that say what they are. A scraper pretending to be
 * Chrome still gets through, which is the safe direction for analytics.
 */
const BOT_MARKERS = [
  'bot',
  'crawl',
  'spider',
  'slurp',
  'facebookexternalhit',
  'meta-externalagent',
  'lightpanda',
  'headless',
  'phantomjs',
  'puppeteer',
  'playwright',
  'python-requests',
  'python-urllib',
  'aiohttp',
  'httpx',
  'curl/',
  'wget/',
  'go-http-client',
  'node-fetch',
  'axios/',
  'okhttp',
  'java/',
  'libwww',
  'scrapy',
  'preview',
  'fetcher',
  'monitor',
  'uptime',
  'lighthouse',
  'pagespeed',
  'gptbot',
  'chatgpt',
  'claude',
  'anthropic',
  'perplexity',
  'bytespider',
  'ccbot',
  'diffbot',
  'semrush',
  'ahrefs',
  'mj12',
  'dataforseo',
] as const

/** A missing user agent is NOT treated as a bot here: server-side events fired
 * from Inngest jobs have no request, so no user agent, and must still land. */
export function isBotUserAgent(userAgent: string | null | undefined): boolean {
  if (!userAgent) return false
  const ua = userAgent.toLowerCase()
  return BOT_MARKERS.some((m) => ua.includes(m))
}
