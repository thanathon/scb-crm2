/**
 * Client-side CSRF Protection Utilities
 * Safe for use in browser environments
 */

'use client'

/**
 * Client-side CSRF token helper (for use in frontend)
 */
export const CSRFClientHelper = {
  /**
   * Get CSRF token from meta tag
   */
  getTokenFromMeta(): string | null {
    if (typeof document === 'undefined') return null

    const metaTag = document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement
    return metaTag?.content || null
  },

  /**
   * Get CSRF token from response headers
   */
  getTokenFromResponse(response: Response): string | null {
    return response.headers.get('x-csrf-token')
  },

  /**
   * Add CSRF token to fetch headers
   */
  addTokenToHeaders(headers: HeadersInit = {}): HeadersInit {
    const token = this.getTokenFromMeta()
    if (!token) return headers

    return {
      ...headers,
      'X-CSRF-Token': token,
    }
  },

  /**
   * Create fetch options with CSRF protection
   */
  createFetchOptions(options: RequestInit = {}): RequestInit {
    return {
      ...options,
      headers: this.addTokenToHeaders(options.headers),
    }
  },

  /**
   * Store CSRF token in meta tag (for use after receiving from server)
   */
  storeTokenInMeta(token: string): void {
    if (typeof document === 'undefined') return

    let metaTag = document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement
    
    if (!metaTag) {
      metaTag = document.createElement('meta')
      metaTag.name = 'csrf-token'
      document.head.appendChild(metaTag)
    }
    
    metaTag.content = token
  },

  /**
   * Update CSRF token from response headers
   */
  updateTokenFromResponse(response: Response): void {
    const token = this.getTokenFromResponse(response)
    if (token) {
      this.storeTokenInMeta(token)
    }
  }
}
