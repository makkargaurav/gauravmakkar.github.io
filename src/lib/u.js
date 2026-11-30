/* Build a link that respects the site's base path. */
export const u = (p = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + String(p).replace(/^\//, '');
