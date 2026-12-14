export { Store } from './index.js';
import BRANDS, { byId } from './brands.js';
import { esc, page } from './ui.js';

export default {
  async fetch(req, env) {
    let store = 'no-binding';
    if (env.STORE) {
      try {
        const stub = env.STORE.get(env.STORE.idFromName('main'));
        const r = await stub.fetch('https://do/', { method: 'POST', body: JSON.stringify({ op: 'stats', args: {} }) });
        store = 'ok ' + r.status + ' ' + (await r.text()).slice(0, 120);
      } catch (e) { store = 'THROW ' + e.message; }
    }
    return new Response(`brands=${BRANDS.length} byId=${typeof byId} esc=${typeof esc} page=${typeof page}\nstore=${store}`);
  },
};
