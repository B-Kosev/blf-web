// Use the public responder link. Short links must open externally because
// resolving their redirect in the browser would require a cross-origin fetch.
export function getGoogleForm(value) {
  if (!value || !URL.canParse(value)) return null

  const url = new URL(value)
  if (url.protocol !== 'https:' || url.username || url.password || url.port) return null

  if (url.hostname === 'forms.gle' && /^\/[\w-]+\/?$/.test(url.pathname)) {
    return { href: url.href, embedUrl: null }
  }

  const responderPath = /^\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?[\w-]+\/viewform\/?$/
  if (url.hostname !== 'docs.google.com' || !responderPath.test(url.pathname)) return null

  url.searchParams.delete('embedded')
  const href = url.href
  url.searchParams.set('embedded', 'true')
  return { href, embedUrl: url.href }
}
