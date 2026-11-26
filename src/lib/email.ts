import { site } from '@/data/site'

/** Decodes the scrambled contact address. Call it only in response to a user action. */
export function decodeEmail() {
  return [...atob(site.emailEncoded)].reverse().join('')
}
