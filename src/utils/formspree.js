/**
 * @param {string} endpoint Formspree form URL
 * @param {Record<string, string>} data
 * @param {File[] | null} [files] optional images — sent as multipart (Formspree file uploads)
 */
export async function submitToFormspree(endpoint, data, files = null) {
  if (!endpoint) return { ok: false, error: 'missing_endpoint' }

  const list = files?.filter(Boolean) ?? []
  if (list.length > 0) {
    const fd = new FormData()
    Object.entries(data).forEach(([k, v]) => {
      if (v != null && v !== '') fd.append(k, String(v))
    })
    list.forEach((file) => fd.append('attachment', file))
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: fd,
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      return { ok: false, error: err.error || res.statusText }
    }
    return { ok: true }
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    return { ok: false, error: err.error || res.statusText }
  }
  return { ok: true }
}
