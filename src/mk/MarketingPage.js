/* Hosts one generated marketing page inside the React app.
 *
 * The page keeps the semantics it had as a standalone document: a single
 * mutable state object, a value function re-run on every render, and DOM
 * effects that run once on mount. What changes is lifecycle - the effects'
 * listeners, timers and root classes are disposed on unmount, and the
 * stylesheet is mounted and removed with the page so nothing reaches the
 * dashboard.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import render from './engine';
import { createScope, mountStyle, mountFonts, defaultSelf } from './runtime';
import { baseCss } from './base';

const CONSENT_KEY = 'tw_cookie_preferences_v1';

// The pages store 'essential' | 'analytics' under tw-cookies. The analytics
// loader reads the older preferences record, so write both and announce it.
function recordConsent(value) {
  try { localStorage.setItem('tw-cookies', value); } catch (e) { /* ignore */ }
  const prefs = {
    necessary: true,
    analytics: value === 'analytics',
    marketing: false,
    updatedAt: new Date().toISOString(),
  };
  try { localStorage.setItem(CONSENT_KEY, JSON.stringify(prefs)); } catch (e) { /* ignore */ }
  try {
    window.dispatchEvent(new CustomEvent('tawaslo:consent-changed', { detail: prefs }));
  } catch (e) { /* ignore */ }
}

export default function MarketingPage({ id, mod, onLinkClick, overrides = null }) {
  const [, bump] = useState(0);

  // One scope per page, shared by this render and this page's effects.
  const scope = useMemo(() => createScope(), [id]);

  // One mutable state object per page, matching the original
  // setState(o){Object.assign(this.state,o)} the effects were written against.
  const stateRef = useRef(null);
  const selfRef = useRef(null);
  const forId = useRef(null);
  if (forId.current !== id) {
    forId.current = id;
    stateRef.current = Object.assign({}, mod.state);
    selfRef.current = defaultSelf();
  }

  const set = useMemo(
    () => (patch) => {
      Object.assign(stateRef.current, patch);
      bump((n) => n + 1);
    },
    [],
  );

  // Shared stylesheet and the designed typefaces, for as long as any site
  // page is on screen.
  useEffect(() => mountStyle('mk-base', baseCss), []);
  useEffect(() => mountFonts(), []);

  // This page's own rules.
  useEffect(() => mountStyle('mk-' + id, mod.css), [id, mod.css]);

  useEffect(() => {
    const self = selfRef.current;
    try {
      mod.effects(self, stateRef.current, set, scope.D, scope.W, scope.T, scope.R, recordConsent);
    } catch (err) {
      // A decorative effect must never take the page down.
      if (process.env.NODE_ENV !== 'production') console.error('[mk effects]', id, err);
    }
    // Let the page place its nav indicator and reveal rows now that the
    // markup is actually in the document.
    scope.T.setTimeout(() => {
      try {
        if (self._home) self._home();
        if (self._after) self._after();
        if (self._chk) self._chk();
      } catch (e) { /* ignore */ }
    }, 0);
    return () => scope.dispose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, scope]);

  let vals = mod.makeVals(
    stateRef.current, set, selfRef.current,
    scope.D, scope.W, scope.T, scope.R, recordConsent,
  );

  // The auth screens keep the designed page but replace its placeholder
  // handlers with ones that actually talk to Supabase.
  if (overrides) vals = Object.assign({}, vals, overrides(vals));

  return (
    <div className="tw-mk-host" onClick={onLinkClick}>
      {render(mod.template, vals)}
    </div>
  );
}
