// Cliente de la API de Jugos Bar. Cookie de sesión HttpOnly (credentials: 'include') + token CSRF en memoria.
// La API usa el mismo protocolo que la página (http o https), así funciona con los dos.
const RAW = (import.meta.env.VITE_API_URL || 'https://api.jugosbar.com').replace(/\/$/, '');
const LOCAL = typeof location !== 'undefined' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const BASE = typeof location !== 'undefined' && location.protocol === 'http:' && !LOCAL ? RAW.replace(/^https:/, 'http:') : RAW;

// Token de sesión del panel (se guarda en el navegador). El nombre setCsrf se conserva por compatibilidad.
const KEY = 'jb_token';
let token = null;
try { token = localStorage.getItem(KEY); } catch (e) { /* sin almacenamiento */ }
export const setCsrf = (t) => {
  token = t || null;
  try { if (token) localStorage.setItem(KEY, token); else localStorage.removeItem(KEY); } catch (e) { /* ignorar */ }
};

export class ApiError extends Error {
  constructor(status, message, data = {}) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

const detail = (d) => {
  const v = d && d.detalles;
  if (!v || typeof v !== 'object') return '';
  return Object.values(v).filter((x) => typeof x === 'string').join('. ');
};

export async function api(method, path, body, opts = {}) {
  const headers = {};
  let payload;
  if (body instanceof FormData) { payload = body; if (method === 'PUT' || method === 'PATCH') { headers['X-HTTP-Method-Override'] = method; method = 'POST'; } }
  else if (body !== undefined) { headers['Content-Type'] = 'application/json'; payload = JSON.stringify(body); }
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(BASE + path, { method, headers, body: payload, signal: opts.signal });
  } catch (e) {
    if (e.name === 'AbortError') throw e;
    throw new ApiError(0, 'No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.');
  }
  let data = {};
  try { data = await res.json(); } catch (e) { /* sin cuerpo */ }
  if (!res.ok) {
    if (res.status === 401 && opts.admin !== false && path.startsWith('/admin')) window.dispatchEvent(new CustomEvent('jb:unauth'));
    const extra = detail(data);
    const msg = res.status === 429
      ? 'Demasiados intentos. Espera un momento e inténtalo de nuevo.'
      : (data.error || 'Ocurrió un error') + (extra && extra !== data.error ? `: ${extra}` : '');
    throw new ApiError(res.status, msg, data);
  }
  return data;
};

export const get = (p, o) => api('GET', p, undefined, o);
export const post = (p, b, o) => api('POST', p, b, o);
export const put = (p, b, o) => api('PUT', p, b, o);
export const patch = (p, b, o) => api('PATCH', p, b, o);
export const del = (p, o) => api('DELETE', p, undefined, o);
