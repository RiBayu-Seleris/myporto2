import { StrictMode, startTransition } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router'
import '@/styles/index.css'
import App from '@/app/App'
import { preloadRoute } from '@/app/routes'
import i18n from '@/lib/i18n'
import { langFromPath } from '@/lib/content'

declare const __ROUTER__: 'browser' | 'memory'

const container = document.getElementById('root')!

// Set the page language before the first render so it matches the prerendered HTML.
void i18n.changeLanguage(langFromPath(window.location.pathname))

function storedMode() {
  try {
    return JSON.parse(localStorage.getItem('rba-prefs') || '{}').state?.mode
  } catch {
    return undefined
  }
}

const app = (
  <StrictMode>
    {__ROUTER__ === 'memory' ? (
      <MemoryRouter>
        <App />
      </MemoryRouter>
    ) : (
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )}
  </StrictMode>
)

// Prerendered pages are hydrated (cheap, no flash). The shared 404 page and Recruiter mode show something
// other than the HTML on the page, so they render fresh. Either way the page module is loaded first, so the
// first render never meets a suspended lazy page.
const canHydrate =
  container.firstElementChild &&
  !container.hasAttribute('data-not-found') &&
  __ROUTER__ === 'browser' &&
  storedMode() !== 'recruiter'

void preloadRoute(window.location.pathname)
  .catch(() => undefined)
  .then(() => {
    if (!canHydrate) return createRoot(container).render(app)
    // A transition lets React split hydration into short tasks, which keeps the page responsive on phones.
    startTransition(() => {
      hydrateRoot(container, app)
    })
  })
