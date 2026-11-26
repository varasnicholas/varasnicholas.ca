/**
 * Cloudflare Worker for varasnicholas.ca.
 *
 * 1. Serves the built site from static assets.
 * 2. Relays PostHog analytics through the site's own domain under PREFIX, so privacy extensions
 *    that block PostHog's domains don't silently drop analytics. Based on PostHog's Cloudflare
 *    reverse-proxy guide (docs/advanced/proxy/cloudflare).
 * 3. Sends a structured log line for each page request and relay call to PostHog Logs over
 *    OpenTelemetry (OTLP/HTTP JSON), so the site's own traffic, status codes and latency can be
 *    searched and charted there. Logs carry no IP addresses, cookies or query strings.
 *
 * Static files (scripts, images, fonts) are served by Cloudflare without running this Worker;
 * see `run_worker_first` in wrangler.jsonc.
 */
const PREFIX = '/lumen'
const API_HOST = 'us.i.posthog.com'
const ASSET_HOST = 'us-assets.i.posthog.com'
// Public project token (the same one the website uses); it authenticates log ingestion.
const PROJECT_TOKEN = 'phc_uN2tTcDsWwZghTku6GfP5r4yA5i9rtwUqC7yTFHKx8ea'
const SERVICE = 'varasnicholas-worker'

/* ------------------------------------------------------------------ logging */

const attr = (key, value) =>
  typeof value === 'number'
    ? { key, value: Number.isInteger(value) ? { intValue: String(value) } : { doubleValue: value } }
    : typeof value === 'boolean'
      ? { key, value: { boolValue: value } }
      : { key, value: { stringValue: String(value) } }

const severity = (status) => (status >= 500 ? [17, 'ERROR'] : status >= 400 ? [13, 'WARN'] : [9, 'INFO'])

/** Builds one OTLP log record. */
function record(message, status, attributes) {
  const [severityNumber, severityText] = severity(status)
  return {
    timeUnixNano: String(Date.now() * 1e6),
    severityNumber,
    severityText,
    body: { stringValue: message },
    attributes: Object.entries(attributes)
      .filter(([, v]) => v !== undefined && v !== null && v !== '')
      .map(([k, v]) => attr(k, v)),
  }
}

/** Ships records to PostHog Logs after the response has gone out. Never affects the visitor. */
function ship(ctx, records) {
  if (!records.length) return
  const body = JSON.stringify({
    resourceLogs: [
      {
        resource: { attributes: [attr('service.name', SERVICE), attr('deployment.environment', 'production')] },
        scopeLogs: [{ scope: { name: 'worker' }, logRecords: records }],
      },
    ],
  })
  ctx.waitUntil(
    fetch(`https://${API_HOST}/i/v1/logs?token=${PROJECT_TOKEN}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    }).catch(() => {}),
  )
}

/** Request details shared by every log line (no IP, no cookies, no query string). */
function describe(request) {
  const url = new URL(request.url)
  let referrer
  try {
    const ref = request.headers.get('referer')
    referrer = ref ? new URL(ref).hostname : undefined
  } catch {
    referrer = undefined
  }
  return {
    'http.request.method': request.method,
    'url.path': url.pathname,
    'client.country': request.cf?.country,
    'cloudflare.colo': request.cf?.colo,
    'http.referrer_host': referrer && referrer !== url.hostname ? referrer : undefined,
  }
}

/* -------------------------------------------------------------- relay paths */

async function retrieveAsset(request, path, ctx) {
  let response = await caches.default.match(request)
  const cached = Boolean(response)
  if (!response) {
    response = await fetch(`https://${ASSET_HOST}${path}`)
    ctx.waitUntil(caches.default.put(request, response.clone()))
  }
  return { response, cached }
}

async function forwardRequest(request, path) {
  const headers = new Headers(request.headers)
  headers.delete('cookie')
  // Forward PostHog keys (Bearer phc_, phs_ or phx_), which the SDK needs; strip any other credentials.
  if (!/^Bearer ph[csx]_/.test(headers.get('authorization') ?? '')) headers.delete('authorization')
  // Keep the visitor's real IP so PostHog can work out their country (it can then discard the IP).
  headers.set('X-Forwarded-For', request.headers.get('CF-Connecting-IP') || '')
  return fetch(
    new Request(`https://${API_HOST}${path}`, {
      method: request.method,
      headers,
      body: request.method !== 'GET' && request.method !== 'HEAD' ? await request.arrayBuffer() : null,
      redirect: request.redirect,
    }),
  )
}

/** Groups relay paths for logging, e.g. /i/v0/e/ -> "events", /s/ -> "replay". */
function relayRoute(path) {
  if (path.startsWith('/static/') || path.startsWith('/array/')) return 'sdk-assets'
  if (path.startsWith('/flags')) return 'flags'
  if (path.startsWith('/s/')) return 'replay'
  if (path.startsWith('/i/v1/logs')) return 'logs'
  return 'events'
}

/* -------------------------------------------------------------------- entry */

export default {
  async fetch(request, env, ctx) {
    const started = Date.now()
    const url = new URL(request.url)
    const base = describe(request)

    if (url.pathname === PREFIX || url.pathname.startsWith(PREFIX + '/')) {
      const path = url.pathname.slice(PREFIX.length) + url.search
      const route = relayRoute(path)
      try {
        if (route === 'sdk-assets') {
          const { response, cached } = await retrieveAsset(request, path, ctx)
          // Cached SDK files are routine; only log fetches that went to PostHog.
          if (!cached || !response.ok)
            ship(ctx, [record(`relay ${route} ${response.status}`, response.status, { ...base, 'relay.route': route, 'http.response.status_code': response.status, 'duration.ms': Date.now() - started })])
          return response
        }
        const response = await forwardRequest(request, path)
        ship(ctx, [record(`relay ${route} ${response.status}`, response.status, { ...base, 'relay.route': route, 'http.response.status_code': response.status, 'duration.ms': Date.now() - started })])
        return response
      } catch (err) {
        ship(ctx, [record(`relay ${route} failed: ${err?.message ?? err}`, 502, { ...base, 'relay.route': route, 'http.response.status_code': 502, 'duration.ms': Date.now() - started, 'error.type': err?.name ?? 'Error' })])
        return new Response('Upstream error', { status: 502 })
      }
    }

    // Pages: serve from static assets and log the request.
    const response = await env.ASSETS.fetch(request)
    ship(ctx, [record(`${request.method} ${url.pathname} ${response.status}`, response.status, { ...base, 'http.response.status_code': response.status, 'duration.ms': Date.now() - started })])
    return response
  },
}
