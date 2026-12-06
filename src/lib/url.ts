// Every internal link goes through url() so the site works both at
// https://<user>.github.io/ and at https://<user>.github.io/<repo>/.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}` || '/';
}

/** The current path without the base, e.g. "/work/robocore-ide". */
export function pathWithoutBase(pathname: string): string {
  const stripped = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return (stripped.replace(/\/$/, '') || '/');
}
