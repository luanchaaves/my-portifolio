export default {
  async fetch(request, env, ctx) {
    // 1. Try serving from Cloudflare Static Assets if available
    if (env && env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      try {
        const assetResponse = await env.ASSETS.fetch(request);
        if (assetResponse && assetResponse.status < 400) {
          return assetResponse;
        }
      } catch (err) {
        // Fallback to origin proxy
      }
    }

    // 2. Direct high-performance proxy to Netlify Production
    const url = new URL(request.url);
    const originUrl = new URL(url.pathname + url.search, 'https://lctechh.netlify.app');

    const newHeaders = new Headers(request.headers);
    newHeaders.set('Host', 'lctechh.netlify.app');
    newHeaders.set('X-Forwarded-Host', url.hostname);

    const init = {
      method: request.method,
      headers: newHeaders,
      redirect: 'follow'
    };

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      init.body = request.body;
    }

    return fetch(originUrl.toString(), init);
  }
};
