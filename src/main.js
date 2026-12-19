import { getGoogleForm } from './google-forms.js'

const base = import.meta.env.BASE_URL
const siteName = document.title
const main = document.querySelector('main')
const pages = new Map(
  Array.from(main.querySelectorAll('[data-route]'), page => [page.dataset.route, page]),
)
const notFound = document.querySelector('#page-not-found')
const links = document.querySelectorAll('nav a')
const aboutLink = document.querySelector('.brand')
const form = getGoogleForm(import.meta.env.VITE_GOOGLE_FORM_URL)

if (form) {
  document.documentElement.setAttribute('data-registration-open', '')
  for (const link of document.querySelectorAll('[data-application-cta]')) {
    link.textContent = 'Кандидатствайте'
  }

  document.querySelector('#registration-pending').hidden = true
  document.querySelector('#registration-open').hidden = false
  const link = document.querySelector('#form-link')
  link.href = form.href
  link.hidden = false
}

function routeFor(pathname) {
  if (!pathname.startsWith(base)) return null
  return '/' + pathname.slice(base.length).replace(/\/+$/, '')
}

function loadRegistrationEmbed() {
  if (!form?.embedUrl) return

  const frame = document.querySelector('#form-embed')
  if (!frame.hasAttribute('src')) {
    frame.src = form.embedUrl
    frame.hidden = false
  }
}

function renderPage() {
  const path = routeFor(location.pathname)
  const current = pages.get(path) ?? notFound

  for (const page of pages.values()) page.hidden = page !== current
  notFound.hidden = current !== notFound

  for (const link of links) {
    const linkPath = routeFor(link.pathname)
    if (linkPath === path) link.setAttribute('aria-current', 'page')
    else if (current !== notFound && path.startsWith(linkPath + '/')) {
      link.setAttribute('aria-current', 'location')
    } else {
      link.removeAttribute('aria-current')
    }
  }

  const heading = current.dataset.pageTitle ?? current.querySelector('h1').textContent
  document.title = heading + ' – ' + siteName
  if (path === '/registration') loadRegistrationEmbed()
}

function pageFragment() {
  const target = document.getElementById(location.hash.slice(1))
  if (target && !target.closest('[hidden]')) return target
}

document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0
    || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

  const link = event.target.closest('a[href]')
  if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin) return

  const path = routeFor(link.pathname)
  if (!pages.has(path) || (link.hash && path === routeFor(location.pathname))) return

  event.preventDefault()
  if (link.href === location.href) return

  history.pushState(null, '', link.href)
  renderPage()
  const target = pageFragment()
  if (target) {
    target.focus({ preventScroll: true })
    target.scrollIntoView()
  } else {
    main.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }
})

window.addEventListener('popstate', () => {
  renderPage()
  if (!location.hash) main.focus({ preventScroll: true })
})

if (routeFor(location.pathname) === '/') {
  const url = new URL(aboutLink.href)
  const previousPath = location.hash.slice(1)
  url.search = location.search
  // Resolve links shared by the earlier hash-based menu.
  if (pages.has(previousPath)) url.pathname = base + previousPath.slice(1)
  else if (previousPath !== '/') url.hash = location.hash
  history.replaceState(null, '', url)
}

renderPage()
pageFragment()?.scrollIntoView()
