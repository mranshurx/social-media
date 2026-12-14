import worker from './index.js';
export { Store } from './index.js';

export default {
  async fetch(req, env, ctx) {
    try {
      return await worker.fetch(req, env, ctx);
    } catch (e) {
      return new Response('OUTER THROW\n' + (e.stack || e.message), { status: 500 });
    }
  },
};
