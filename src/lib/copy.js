import en from '@/locales/en.json'

function get(path) {
  return path.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), en)
}

/** Raw nested value from `en.json` (arrays, objects) — e.g. skill lists. */
export function raw(path) {
  return get(path)
}

/**
 * English copy from `locales/en.json` (replaces removed i18n).
 * @param {string} path dot path e.g. `nav.home`
 * @param {Record<string, string | number>?} vars interpolate `{{key}}`
 */
export function t(path, vars) {
  const v = get(path)
  if (v == null) return path
  if (typeof v === 'string' && vars) {
    return v.replace(/\{\{(\w+)\}\}/g, (_, k) => String(vars[k] ?? ''))
  }
  return v
}

export { en as copyRoot }
