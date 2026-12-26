import { describe, expect, it } from 'vitest'
import { isHttpUrl } from '../../utils/url'

describe('isHttpUrl', () => {
  it('accepts http and https URLs', () => {
    expect(isHttpUrl('https://github.com/org/repo/pull/142')).toBe(true)
    expect(isHttpUrl('http://jira.local/browse/SEC-1')).toBe(true)
  })
  it('rejects dangerous or non-web schemes', () => {
    expect(isHttpUrl('javascript:alert(1)')).toBe(false)
    expect(isHttpUrl('data:text/html,<script>alert(1)</script>')).toBe(false)
    expect(isHttpUrl('file:///etc/passwd')).toBe(false)
    expect(isHttpUrl('vbscript:msgbox(1)')).toBe(false)
  })
  it('rejects malformed input', () => {
    expect(isHttpUrl('')).toBe(false)
    expect(isHttpUrl('not a url')).toBe(false)
    expect(isHttpUrl('example.com')).toBe(false)
  })
})
