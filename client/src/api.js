// URLs of the module data: the Express API, or static JSON files in the
// GitHub Pages build (`vite build --mode pages`, see vite.config.js).
const STATIC = import.meta.env.MODE === 'pages';
const BASE = import.meta.env.BASE_URL;

export const modulesUrl = STATIC ? `${BASE}api/modules.json` : '/api/modules';

export function moduleUrl(id) {
  return STATIC ? `${BASE}api/modules/${encodeURIComponent(id)}.json` : `/api/modules/${encodeURIComponent(id)}`;
}
