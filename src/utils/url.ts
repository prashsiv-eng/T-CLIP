/**
 * Returns true only for well-formed http(s) URLs.
 * `new URL()` alone also accepts `javascript:`, `data:`, `file:` etc., which we
 * flag in the UI so non-web schemes aren't mistakenly entered as evidence links.
 */
export function isHttpUrl(value: string): boolean {
  try {
    const u = new URL(value)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}
