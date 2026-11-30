/* The public Tawaslo site.
 *
 * Every page here is the designed page from the handoff, rendered through
 * src/mk. Routing, metadata and the bridge to the app's auth screens live in
 * this file; none of the page markup does.
 *
 * The component's props are unchanged, so TawasaloApp.js needs no edit.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import MarketingPage from './mk/MarketingPage';
import { saveWaitlist, waitlistThrottled } from './waitlistStore';

import * as homePage from './mk/pages/home';
import * as platformPage from './mk/pages/platform';
import * as whoItsForPage from './mk/pages/whoItsFor';
import * as aboutPage from './mk/pages/about';
import * as securityPage from './mk/pages/security';
import * as faqPage from './mk/pages/faq';
import * as contactPage from './mk/pages/contact';
import * as privacyPage from './mk/pages/privacy';
import * as termsPage from './mk/pages/terms';
import * as pricingPage from './mk/pages/pricing';
import * as notFoundPage from './mk/pages/notFound';

const PAGES = {
  home: homePage,
  platform: platformPage,
  solutions: whoItsForPage,
  pricing: pricingPage,
  about: aboutPage,
  security: securityPage,
  faq: faqPage,
  contact: contactPage,
  privacy: privacyPage,
  terms: termsPage,
  notfound: notFoundPage,
};

/* ------------------------------------------------------------------ routes */

// Canonical path per page. Every path the live site already serves is still
// here; /about is the only addition.
const SITE_PATHS = {
  home: '/',
  platform: '/platform',
  solutions: '/who-its-for',
  pricing: '/pricing',
  about: '/about',
  security: '/security',
  faq: '/faq',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
};
const SITE_PAGES = Object.fromEntries(
  Object.entries(SITE_PATHS).map(([page, path]) => [path, page]),
);

// Nothing lives only as a homepage anchor any more; every nav item is a page.
const SECTION_PATHS = {};

// The designed pages link to each other by filename.
const FILE_PAGES = {
  'index.html': 'home',
  'platform.html': 'platform',
  'who-its-for.html': 'solutions',
  'pricing.html': 'pricing',
  'about.html': 'about',
  'security.html': 'security',
  'faq.html': 'faq',
  'contact.html': 'contact',
  'privacy.html': 'privacy',
  'terms.html': 'terms',
  '404.html': 'notfound',
};

// Filenames that belong to the auth screens rather than the public site.
const FILE_AUTH = {
  'sign-in.html': 'login',
  'sign-up.html': 'register',
  'forgot-password.html': 'forgot',
  'check-email.html': 'confirmation',
  'reset-password.html': 'recovery',
};

const SITE_META = {
  home: {
    title: 'Tawaslo | Social intelligence for agencies & brands',
    description: 'Plan, publish, respond and measure customer growth in one calm social media workspace.',
  },
  platform: {
    title: 'Tawaslo Platform | One connected social workspace',
    description: 'See how Tawaslo connects planning, publishing, conversations, customer growth and reporting.',
  },
  solutions: {
    title: 'Tawaslo for agencies, brands and local businesses',
    description: 'A focused social media workspace shaped for agencies, freelancers, brands, hospitality and service teams.',
  },
  pricing: {
    title: 'Tawaslo Pricing | Start with 30 days free',
    description: 'Clear Tawaslo plans for independent businesses, growing teams, agencies and white-label studios. Every plan starts with a 30-day trial.',
  },
  about: {
    title: 'About Tawaslo | Why we built it',
    description: 'Who is behind Tawaslo and what the product is trying to make easier for social teams.',
  },
  security: {
    title: 'Security at Tawaslo | Clear access and control',
    description: 'How Tawaslo approaches workspace separation, roles, connected accounts and human review.',
  },
  faq: {
    title: 'Tawaslo FAQ | Useful answers before you begin',
    description: 'Answers about Tawaslo workspaces, trials, languages, approvals, teams and connected social accounts.',
  },
  contact: {
    title: 'Contact Tawaslo | Tell us what you manage',
    description: 'Talk to Tawaslo about your brands, team and social media workflow.',
  },
  privacy: {
    title: 'Tawaslo Privacy Policy',
    description: 'How Tawaslo handles account details, connected platforms, content and service data.',
  },
  terms: {
    title: 'Tawaslo Terms of Service',
    description: 'The terms that apply when using Tawaslo and connected social platforms.',
  },
  notfound: {
    title: 'Page not found | Tawaslo',
    description: 'The page you requested could not be found.',
  },
};

const VALID = Object.keys(PAGES);

/* --------------------------------------------------------------- analytics */

// Vercel Web Analytics for the public site only, and only once the visitor has
// turned Analytics on in the cookie banner. No script loads otherwise.
function SiteAnalytics() {
  useEffect(() => {
    const key = 'tw_cookie_preferences_v1';
    const allowed = () => {
      try {
        if (JSON.parse(localStorage.getItem(key) || '{}').analytics) return true;
        return localStorage.getItem('tw-cookies') === 'analytics';
      } catch (e) { return false; }
    };
    const load = () => {
      if (typeof document === 'undefined') return;
      if (document.getElementById('tw-va')) return;
      const tag = document.createElement('script');
      tag.id = 'tw-va';
      tag.defer = true;
      tag.src = '/_vercel/insights/script.js';
      document.head.appendChild(tag);
    };
    if (allowed()) load();
    const onChange = (event) => {
      if (event && event.detail && event.detail.analytics) load();
    };
    window.addEventListener('tawaslo:consent-changed', onChange);
    return () => window.removeEventListener('tawaslo:consent-changed', onChange);
  }, []);
  return null;
}

/* ------------------------------------------------------------------- shell */

export default function MarketingExperience({
  onGetStarted = () => {},
  onLogin = () => {},
  onAuthPage = null,
  isAuthenticated = false,
}) {
  const readLocation = () => {
    if (typeof window === 'undefined') return { page: 'home', hash: '' };
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    if (SITE_PAGES[path]) return { page: SITE_PAGES[path], hash: window.location.hash || '' };
    if (SECTION_PATHS[path]) return SECTION_PATHS[path];
    // legacy #site-<page> links
    const legacy = window.location.hash.startsWith('#site-')
      ? window.location.hash.replace('#site-', '')
      : '';
    if (VALID.includes(legacy)) return { page: legacy, hash: '' };
    return { page: 'notfound', hash: '' };
  };

  const [page, setPage] = useState(() => readLocation().page);
  const pendingHash = useRef('');

  const scrollToHash = useCallback((hash) => {
    if (typeof window === 'undefined') return;
    if (!hash || hash.length < 2) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const go = () => {
      let el = null;
      try { el = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { el = null; }
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'auto' });
    };
    // two frames: after React has painted the new page
    window.requestAnimationFrame(() => window.requestAnimationFrame(go));
  }, []);

  const navigate = useCallback((next, hash = '') => {
    if (!VALID.includes(next)) return;
    pendingHash.current = hash;
    setPage(next);
    if (typeof window !== 'undefined') {
      const path = (SITE_PATHS[next] || '/') + (hash || '');
      if (window.location.pathname + window.location.hash !== path) {
        window.history.pushState(null, '', path);
      }
    }
    scrollToHash(hash);
  }, [scrollToHash]);

  // Back / forward and legacy hash links.
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const sync = () => {
      const next = readLocation();
      pendingHash.current = next.hash;
      setPage(next.page);
      scrollToHash(next.hash);
    };
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    const current = readLocation();
    const canonical = SITE_PATHS[current.page];
    if (canonical) {
      const want = canonical + (current.hash || '');
      if (window.location.pathname + window.location.hash !== want) {
        window.history.replaceState(null, '', want);
      }
    }
    if (current.hash) scrollToHash(current.hash);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Title, description, canonical and robots per page.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const meta = SITE_META[page] || SITE_META.notfound;
    document.title = meta.title;
    const setMeta = (selector, attribute, value) => {
      let node = document.head.querySelector(selector);
      if (!node) {
        node = document.createElement('meta');
        const match = selector.match(/\[(name|property)="([^"]+)"\]/);
        if (match) node.setAttribute(match[1], match[2]);
        document.head.appendChild(node);
      }
      node.setAttribute(attribute, value);
    };
    const url = page === 'notfound'
      ? window.location.href
      : 'https://tawaslo.com' + (SITE_PATHS[page] || '/');
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
    setMeta('meta[name="robots"]', 'content',
      page === 'notfound' ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [page]);

  // The old footer's cookie button dispatched this event; keep it working.
  useEffect(() => {
    const show = () => document.documentElement.classList.add('ck-open');
    window.addEventListener('tawaslo:manage-cookies', show);
    return () => window.removeEventListener('tawaslo:manage-cookies', show);
  }, []);

  // The designed pages link by filename. Translate those into app navigation
  // and leave anchors, mail links and anything external to the browser.
  const onLinkClick = useCallback((event) => {
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey
        || event.shiftKey || event.altKey) return;
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const anchor = target.closest('a[href]');
    if (!anchor) return;
    const raw = anchor.getAttribute('href') || '';
    if (!raw) return;
    const anchorTarget = anchor.getAttribute('target');
    if (anchorTarget && anchorTarget !== '_self') return;
    if (/^(https?:|mailto:|tel:|\/\/)/i.test(raw)) return;
    if (raw.charAt(0) === '#') return;                 // same-page anchor

    const hashAt = raw.indexOf('#');
    const file = hashAt === -1 ? raw : raw.slice(0, hashAt);
    const hash = hashAt === -1 ? '' : raw.slice(hashAt);
    const name = file.replace(/^\.?\//, '');

    if (FILE_AUTH[name]) {
      event.preventDefault();
      const mode = FILE_AUTH[name];
      if (onAuthPage) onAuthPage(mode);
      else if (mode === 'register') onGetStarted();
      else onLogin();
      return;
    }
    const next = FILE_PAGES[name];
    if (next) {
      event.preventDefault();
      navigate(next, hash);
    }
  }, [navigate, onAuthPage, onGetStarted, onLogin]);

  // The homepage collects waitlist signups in two places. Both shipped with a
  // placeholder that only animated; these store the row for real.
  const overrides = useCallback((vals) => {
    if (page !== 'home') return {};
    return {
      // the dialog
      sendW: async () => {
        const modal = document.querySelector('.r1 .wl');
        if (!modal || modal.classList.contains('busy')) return;
        const input = modal.querySelector('input[name=wlemail]');
        const value = input ? input.value.trim() : '';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
          modal.classList.remove('er');
          void modal.offsetWidth;
          modal.classList.add('er');
          if (input) input.focus();
          return;
        }
        modal.classList.remove('er');
        modal.classList.add('busy');
        const picked = modal.querySelector('input[name=wlkind]:checked');
        if (!waitlistThrottled()) {
          const { ok } = await saveWaitlist({
            email: value,
            kind: picked ? picked.value : null,
            source: 'home-dialog',
          });
          if (!ok) {
            modal.classList.remove('busy');
            modal.classList.add('er');
            if (input) input.focus();
            return;
          }
        }
        const slot = modal.querySelector('.wl-em');
        if (slot) slot.textContent = value;
        modal.classList.remove('busy');
        modal.classList.add('ok');
        const done = modal.querySelector('.wl-done');
        if (done) done.focus();
      },
      // the short form at the foot of the page
      joinW: async () => {
        const input = document.querySelector('.r1 .ef input');
        const value = input ? input.value.trim() : '';
        if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && !waitlistThrottled()) {
          await saveWaitlist({ email: value, source: 'home-footer' });
        }
        if (vals.joinW) vals.joinW();   // the page's own success state
      },
    };
  }, [page]);

  const mod = PAGES[page] || PAGES.notfound;

  return (
    <div className="tw-mk" data-site-page={page} data-authed={isAuthenticated ? '1' : '0'}>
      <MarketingPage id={page} mod={mod} onLinkClick={onLinkClick} overrides={overrides} />
      <SiteAnalytics />
    </div>
  );
}
