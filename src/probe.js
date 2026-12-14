export { Store } from './store.js';

let app = null;
let loadErr = null;

async function getApp() {
  if (app) return app;
  if (loadErr) throw loadErr;
  try {
    const m = await import('./index.js');
    if (!m.default || typeof m.default.fetch !== 'function') {
      throw new Error('src/index.js default export has no fetch() — file is truncated or malformed');
    }
    app = m.default;
    return app;
  } catch (e) {
    loadErr = e;
    throw e;
  }
}

const esc = s => String(s == null ? '' : s)
  .replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);

    if (url.pathname === '/__diag') {
      const lines = [];
      const probe = async (name, fn) => {
        try { await fn(); lines.push('OK    ' + name); }
        catch (e) { lines.push('FAIL  ' + name + '\n      ' + (e && (e.stack || e.message))); }
      };

      await probe('env.STORE binding present', async () => {
        if (!env || !env.STORE) throw new Error('env.STORE is undefined — durable_objects binding or migration not applied');
      });
      await probe('env.ADMIN_PASSWORD present', async () => {
        if (!env || !env.ADMIN_PASSWORD) throw new Error('not set — falling back to "changeme"');
      });
      await probe('import src/store.js', async () => {
        const m = await import('./store.js');
        if (typeof m.Store !== 'function') throw new Error('Store class not exported');
      });
      await probe('import src/ui.js', async () => {
        const m = await import('./ui.js');
        if (typeof m.esc !== 'function' || typeof m.page !== 'function') throw new Error('esc/page not exported');
      });
      await probe('import src/brands.js', async () => {
        const m = await import('./brands.js');
        if (!Array.isArray(m.default) || m.default.length === 0) throw new Error('default export is not a non-empty array');
        if (typeof m.byId !== 'function') throw new Error('byId not exported');
      });
      await probe('import src/index.js', async () => {
        const m = await import('./index.js');
        if (!m.default || typeof m.default.fetch !== 'function') throw new Error('default export has no fetch()');
      });
      await probe('durable object round-trip', async () => {
        if (!env || !env.STORE) throw new Error('no binding');
        const stub = env.STORE.get(env.STORE.idFromName('main'));
        const r = await stub.fetch('https://do/', { method: 'POST', body: JSON.stringify({ op: 'stats' }) });
        const j = await r.json();
        if (typeof j.total !== 'number') throw new Error('DO replied ' + JSON.stringify(j));
      });

      const bad = lines.some(l => l.startsWith('FAIL'));
      return new Response('PhishLab diagnostics\n\n' + lines.join('\n') + '\n', {
        status: bad ? 500 : 200,
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
      });
    }

    try {
      const w = await getApp();
      return await w.fetch(req, env, ctx);
    } catch (e) {
      return new Response('OUTER THROW\n\n' + (e && (e.stack || e.message)), {
        status: 500,
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
      });
    }
  },
};
