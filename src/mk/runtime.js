/* Tawaslo marketing pages — effect scope.
 *
 * The standalone pages attached their listeners and timers for the lifetime of
 * the document and never removed them, which was correct for a page that only
 * ever unloads. Inside the app a page unmounts when the visitor navigates, so
 * every listener, timer and root-level class a page adds is recorded here and
 * undone on unmount.
 *
 * The page source calls __D / __W / __T / __R instead of document / window /
 * setTimeout / documentElement.classList. Those are the only substitutions.
 */

export function createScope() {
  const listeners = [];
  const timeouts = new Set();
  const intervals = new Set();
  const frames = new Set();
  const rootClasses = new Set();
  let live = true;

  function track(target) {
    return {
      addEventListener(ev, fn, opts) {
        if (!live) return;
        target.addEventListener(ev, fn, opts);
        listeners.push([target, ev, fn, opts]);
      },
      removeEventListener(ev, fn, opts) {
        target.removeEventListener(ev, fn, opts);
        for (let i = listeners.length - 1; i >= 0; i--) {
          const l = listeners[i];
          if (l[0] === target && l[1] === ev && l[2] === fn) listeners.splice(i, 1);
        }
      },
    };
  }

  const T = {
    setTimeout(fn, ms) {
      if (!live) return 0;
      const id = window.setTimeout(function () {
        timeouts.delete(id);
        if (live) fn();
      }, ms);
      timeouts.add(id);
      return id;
    },
    clearTimeout(id) {
      timeouts.delete(id);
      window.clearTimeout(id);
    },
    setInterval(fn, ms) {
      if (!live) return 0;
      const id = window.setInterval(function () {
        if (live) fn();
      }, ms);
      intervals.add(id);
      return id;
    },
    clearInterval(id) {
      intervals.delete(id);
      window.clearInterval(id);
    },
    raf(fn) {
      if (!live) return 0;
      const id = window.requestAnimationFrame(function (t) {
        frames.delete(id);
        if (live) fn(t);
      });
      frames.add(id);
      return id;
    },
    cancelAnimationFrame(id) {
      frames.delete(id);
      window.cancelAnimationFrame(id);
    },
  };

  // Root-level state classes (how-in, fx-in, ck-open, wl-open, ...). Recorded
  // so a page cannot leave the document in its own state after unmount.
  const R = {
    add() {
      for (const c of arguments) {
        document.documentElement.classList.add(c);
        rootClasses.add(c);
      }
    },
    remove() {
      for (const c of arguments) {
        document.documentElement.classList.remove(c);
        rootClasses.delete(c);
      }
    },
    toggle(c, force) {
      const on = force === undefined
        ? !document.documentElement.classList.contains(c)
        : !!force;
      if (on) R.add(c); else R.remove(c);
      return on;
    },
    contains(c) {
      return document.documentElement.classList.contains(c);
    },
  };

  function dispose() {
    live = false;
    for (const [target, ev, fn, opts] of listeners) {
      try { target.removeEventListener(ev, fn, opts); } catch (e) { /* ignore */ }
    }
    listeners.length = 0;
    timeouts.forEach((id) => window.clearTimeout(id));
    intervals.forEach((id) => window.clearInterval(id));
    frames.forEach((id) => window.cancelAnimationFrame(id));
    timeouts.clear(); intervals.clear(); frames.clear();
    rootClasses.forEach((c) => document.documentElement.classList.remove(c));
    rootClasses.clear();
  }

  return { D: track(document), W: track(window), T, R, dispose };
}

/* ----------------------------------------------------------- page styles */

const sheets = new Map();

/** Add a page's stylesheet delta; returns a function that removes it. */
export function mountStyle(id, css) {
  if (!css) return function () {};
  let entry = sheets.get(id);
  if (!entry) {
    const el = document.createElement('style');
    el.setAttribute('data-mk-page', id);
    el.appendChild(document.createTextNode(css));
    document.head.appendChild(el);
    entry = { el, count: 0 };
    sheets.set(id, entry);
  }
  entry.count++;
  return function () {
    entry.count--;
    if (entry.count <= 0) {
      if (entry.el.parentNode) entry.el.parentNode.removeChild(entry.el);
      sheets.delete(id);
    }
  };
}

/* ----------------------------------------------------------- webfonts */

// The designed pages are set in Plus Jakarta Sans, Fraunces and IBM Plex Sans
// Arabic and loaded them in their own <head>. The app has never loaded any
// webfont, so without this the site falls back to a system face and the
// layout is not the one that was designed.
//
// Mounted and removed with the site pages, so the dashboard keeps rendering
// exactly as it does today.
const FONT_HREF = 'https://fonts.googleapis.com/css2'
  + '?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800'
  + '&family=Fraunces:opsz,wght@9..144,500'
  + '&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700'
  + '&display=swap';

let fontUsers = 0;

export function mountFonts() {
  fontUsers++;
  if (!document.getElementById('tw-mk-fonts')) {
    const pre1 = document.createElement('link');
    pre1.id = 'tw-mk-fonts-pre1';
    pre1.rel = 'preconnect';
    pre1.href = 'https://fonts.googleapis.com';
    const pre2 = document.createElement('link');
    pre2.id = 'tw-mk-fonts-pre2';
    pre2.rel = 'preconnect';
    pre2.href = 'https://fonts.gstatic.com';
    pre2.crossOrigin = 'anonymous';
    const sheet = document.createElement('link');
    sheet.id = 'tw-mk-fonts';
    sheet.rel = 'stylesheet';
    sheet.href = FONT_HREF;
    document.head.appendChild(pre1);
    document.head.appendChild(pre2);
    document.head.appendChild(sheet);
  }
  return function () {
    fontUsers--;
    if (fontUsers > 0) return;
    for (const id of ['tw-mk-fonts', 'tw-mk-fonts-pre1', 'tw-mk-fonts-pre2']) {
      const el = document.getElementById(id);
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }
  };
}

/* ------------------------------------------------------- self defaults */

// `set()` inside a page's value function calls self._snap() without guarding
// it. The page assigns the real one synchronously on mount; these no-ops close
// the gap between first paint and that effect.
export function defaultSelf() {
  return {
    _snap() { return {}; },
    _restore() {},
    _home() {},
    _after() {},
    _chk() {},
  };
}
