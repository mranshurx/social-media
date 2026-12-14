import BRANDS, { byId } from './brands.js';
import { esc, page } from './ui.js';
export default { async fetch() {
  return new Response('brands=' + BRANDS.length + ' byId=' + typeof byId + ' esc=' + typeof esc + ' page=' + typeof page);
}};
