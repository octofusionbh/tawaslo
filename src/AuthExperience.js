/* Tawaslo account screens.
 *
 * The pages are the designed ones from the handoff, rendered through src/mk.
 * Each designed page ships a placeholder handler that fakes a one-second wait
 * and then shows its success state; this file replaces those handlers with
 * real Supabase calls and drives the page's own success and error states from
 * the result. The designed markup, CSS and animations are untouched.
 *
 * Props are unchanged, so TawasaloApp.js needs no edit.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  signIn, resendConfirmation, resetPassword, updatePassword,
} from './supabase';
import { saveWaitlist, waitlistThrottled } from './waitlistStore';
import MarketingPage from './mk/MarketingPage';

import * as signInPage from './mk/pages/signIn';
import * as signUpPage from './mk/pages/signUp';
import * as forgotPage from './mk/pages/forgotPassword';
import * as checkEmailPage from './mk/pages/checkEmail';
import * as resetPage from './mk/pages/resetPassword';

// Public sign-ups are closed until launch; `register` shows the waitlist.
// Flip to true only once self-serve signup is meant to open.
const SIGNUPS_OPEN = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function friendlyError(error, action = 'sign in') {
  const raw = String((error && error.message) || error || '').toLowerCase();
  if (raw.includes('invalid login') || raw.includes('invalid credentials'))
    return 'Check your email and password, then try again. You can reset your password if it has slipped your mind.';
  if (raw.includes('email not confirmed'))
    return 'Confirm your email before signing in. Check the confirmation message we sent you.';
  if (raw.includes('already registered') || raw.includes('already exists'))
    return 'An account already uses this email. Sign in or reset the password instead.';
  if (raw.includes('rate') || raw.includes('too many'))
    return 'Too many attempts were made. Wait a few minutes, then try again.';
  if (raw.includes('password'))
    return 'That password cannot be used. Choose at least 8 characters and try again.';
  if (raw.includes('fetch') || raw.includes('network') || raw.includes('failed to'))
    return 'We could not reach Tawaslo. Check your connection and try again.';
  return `We could not ${action}. Try again, or contact support if the problem continues.`;
}

/* ------------------------------------------------- small DOM helpers ----
 * The designed pages signal state with classes rather than React state, so
 * these mirror exactly what the page's own handlers did.
 */

const q = (sel) => (typeof document === 'undefined' ? null : document.querySelector('.r1 ' + sel));

function replay(el) {
  // restart a CSS animation
  if (el) { void el.offsetWidth; }
}

function showAlert(el, message) {
  if (!el) return;
  if (message) {
    const slot = el.querySelector('span');
    if (slot) slot.textContent = message;
  }
  el.classList.remove('show');
  replay(el);
  el.classList.add('show');
}

function hideAlert(el) {
  if (el) el.classList.remove('show');
}

function markBad(field, bad) {
  if (!field) return;
  field.classList.remove('bad');
  replay(field);
  if (bad) field.classList.add('bad');
}

function busy(btn, on) {
  if (!btn) return;
  btn.classList.toggle('busy', !!on);
}

/* ------------------------------------------------------------------------ */

const PAGE_OF = {
  login: { id: 'signIn', mod: signInPage },
  register: { id: 'signUp', mod: signUpPage },
  forgot: { id: 'forgotPassword', mod: forgotPage },
  recovery: { id: 'resetPassword', mod: resetPage },
  confirmation: { id: 'checkEmail', mod: checkEmailPage },
  'confirm-error': { id: 'checkEmail', mod: checkEmailPage },
  created: { id: 'checkEmail', mod: checkEmailPage },
  'reset-sent': { id: 'checkEmail', mod: checkEmailPage },
};

export default function AuthExperience({
  authPage = 'login',
  setAuthPage = () => {},
  setIsAuthed = () => {},
  setRecovery = () => {},
  setShowLanding = () => {},
  recoveryVerified = false,
  authLinkError = false,
}) {
  const [email, setEmail] = useState('');
  const [accountCreated, setAccountCreated] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [passwordUpdated, setPasswordUpdated] = useState(false);
  const submittingRef = useRef(false);

  const displayMode = accountCreated ? 'created'
    : resetSent ? 'reset-sent'
      : passwordUpdated ? 'updated'
        : authPage;

  const target = PAGE_OF[displayMode] || PAGE_OF[authPage] || PAGE_OF.login;

  useEffect(() => {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [target.id]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const label = {
      login: 'Sign in',
      register: SIGNUPS_OPEN ? 'Create account' : 'Join the waitlist',
      forgot: 'Reset password',
      recovery: 'Set new password',
      created: 'Check your email',
      'reset-sent': 'Check your inbox',
      confirmation: 'Confirm your email',
      'confirm-error': 'Confirm your email',
      updated: 'Password updated',
    }[displayMode] || 'Account';
    document.title = `${label} | Tawaslo`;
  }, [displayMode]);

  // Show the signed-in address on the check-email page, and put the reset
  // page into its expired state when the recovery link is not usable.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const who = q('.ce-who');
    if (who && email) who.textContent = email;
    const card = q('.np-card');
    if (card && authPage === 'recovery') {
      card.classList.toggle('exp', !recoveryVerified || authLinkError);
    }
  });

  const backToSite = useCallback(() => {
    try {
      sessionStorage.removeItem('tw_in_app');
      window.history.replaceState({}, '', '/');
    } catch (e) { /* ignore */ }
    setRecovery(false);
    setAuthPage('login');
    setShowLanding(true);
  }, [setAuthPage, setRecovery, setShowLanding]);

  const changeMode = useCallback((mode) => {
    setAccountCreated(false);
    setResetSent(false);
    setPasswordUpdated(false);
    if (authPage === 'recovery' || authPage === 'confirm-error') {
      setRecovery(false);
      try { window.history.replaceState({}, '', '/'); } catch (e) { /* ignore */ }
    }
    setAuthPage(mode);
  }, [authPage, setAuthPage, setRecovery]);

  const enterAfterReset = useCallback(() => {
    try {
      window.history.replaceState({}, '', '/');
      sessionStorage.setItem('tw_in_app', '1');
    } catch (e) { /* ignore */ }
    setRecovery(false);
    setIsAuthed(true);
  }, [setIsAuthed, setRecovery]);

  /* -------------------------------------------------------- sign in ---- */

  const doSignIn = useCallback(async (vals) => {
    const form = q('.si-f');
    const btn = form && form.querySelector('.fk-btn');
    const alert = q('.si-al');
    if (!form || !btn || btn.classList.contains('busy')) return;
    const em = form.querySelector('#si-em');
    const pw = form.querySelector('#si-pw');
    if (!em || !pw) return;

    const value = (em.value || '').trim();
    const secret = pw.value || '';
    const okEmail = EMAIL_RE.test(value);
    const okPassword = secret.length > 0;
    const fieldEmail = em.closest('.fk-f');
    const fieldPassword = pw.closest('.fk-f');
    markBad(fieldEmail, !okEmail);
    markBad(fieldPassword, !okPassword);
    if (!okEmail || !okPassword) {
      showAlert(alert, vals.t && vals.t.fixIt);
      (okEmail ? pw : em).focus();
      return;
    }
    hideAlert(alert);
    if (submittingRef.current) return;
    submittingRef.current = true;
    busy(btn, true);
    setEmail(value.toLowerCase());

    const keep = form.querySelector('input[name="keep"]');
    try { localStorage.setItem('tw_remember', keep && !keep.checked ? '0' : '1'); } catch (e) { /* ignore */ }

    try {
      const { data, error } = await signIn(value.toLowerCase(), secret);
      if (error) {
        busy(btn, false);
        if (error.code === 'email_not_confirmed'
            || /email not confirmed/i.test(error.message || '')) {
          pw.value = '';
          setAccountCreated(true);
          return;
        }
        // The field-level message reads "Enter your password", which is only
        // true when the box is empty. A rejected password is reported in the
        // alert instead, so the two never contradict each other.
        showAlert(alert, friendlyError(error));
        return;
      }
      if (!(data && ((data.session && data.session.user) || data.user))) {
        throw new Error('Missing session');
      }
      try { sessionStorage.setItem('tw_in_app', '1'); } catch (e) { /* ignore */ }
      pw.value = '';
      // The page's own "signing you in" card, for the moment before the app
      // swaps to the workspace.
      const card = q('.sa-card');
      const wrap = q('.sa');
      if (card) {
        const whoEl = card.querySelector('.sa-who');
        if (whoEl) whoEl.textContent = value;
        card.classList.add('done');
      }
      if (wrap) wrap.classList.add('go');
      setIsAuthed(true);
    } catch (err) {
      busy(btn, false);
      showAlert(alert, friendlyError(err));
    } finally {
      submittingRef.current = false;
    }
  }, [setIsAuthed]);

  /* ------------------------------------------------------- waitlist ---- */

  const doWaitlist = useCallback(async (vals) => {
    const form = q('.su-f');
    const btn = form && form.querySelector('.fk-btn');
    const alert = q('.su-al');
    if (!form || !btn || btn.classList.contains('busy')) return;
    const nm = form.querySelector('#su-nm');
    const em = form.querySelector('#su-em');
    if (!nm || !em) return;

    const name = (nm.value || '').trim();
    const value = (em.value || '').trim();
    const okName = name.length > 1;
    const okEmail = EMAIL_RE.test(value);
    const fieldName = nm.closest('.fk-f');
    const fieldEmail = em.closest('.fk-f');
    markBad(fieldName, !okName);
    markBad(fieldEmail, !okEmail);
    if (!okName || !okEmail) {
      showAlert(alert, vals.t && vals.t.fixIt);
      (okName ? em : nm).focus();
      return;
    }
    hideAlert(alert);
    if (submittingRef.current) return;

    const pick = (field) => {
      const el = form.querySelector(`input[name="${field}"]:checked`);
      return el ? el.value : null;
    };

    const finish = () => {
      const card = q('.au-f');
      if (card) {
        const isArabic = !!document.querySelector('.r1.rtl');
        const nameSlot = card.querySelector('.su-nm');
        const emailSlot = card.querySelector('.su-em');
        if (nameSlot) nameSlot.textContent = (isArabic ? ' يا ' : ', ') + name.split(' ')[0];
        if (emailSlot) emailSlot.textContent = value;
        card.classList.add('done');
      }
      busy(btn, false);
    };

    if (waitlistThrottled()) { finish(); return; }

    submittingRef.current = true;
    busy(btn, true);
    setEmail(value.toLowerCase());

    const { ok } = await saveWaitlist({
      email: value,
      name,
      kind: pick('kind'),
      accounts: pick('accounts'),
      source: 'signup',
    });
    submittingRef.current = false;
    if (!ok) {
      busy(btn, false);
      showAlert(alert, 'We could not save that just now. Please try again in a moment.');
      return;
    }
    finish();
  }, []);

  /* -------------------------------------------------- forgot password -- */

  const doForgot = useCallback(async (vals) => {
    const card = q('.fp-card');
    const btn = card && card.querySelector('.fk-btn');
    if (!card || !btn || btn.classList.contains('busy')) return;
    const em = card.querySelector('#fp-em');
    if (!em) return;
    const value = (em.value || '').trim();
    const field = em.closest('.fk-f');
    markBad(field, !EMAIL_RE.test(value));
    if (!EMAIL_RE.test(value)) { em.focus(); return; }
    if (submittingRef.current) return;
    submittingRef.current = true;
    busy(btn, true);
    setEmail(value.toLowerCase());
    try {
      await resetPassword(value.toLowerCase());
    } catch (e) { /* ignore */ }
    // Always the same answer, so this screen never reveals whether an
    // address is registered.
    busy(btn, false);
    const who = card.querySelector('.fp-who');
    if (who) who.textContent = value;
    card.classList.add('done');
    if (vals.resend) vals.resend();      // the page's own countdown
    submittingRef.current = false;
  }, []);

  const doForgotResend = useCallback(async (vals) => {
    if (vals.resend) vals.resend();
    if (submittingRef.current || !email) return;
    submittingRef.current = true;
    try { await resetPassword(email); } catch (e) { /* ignore */ }
    submittingRef.current = false;
  }, [email]);

  /* ---------------------------------------------- confirmation resend -- */

  const doConfirmResend = useCallback(async (vals) => {
    if (vals.resend) vals.resend();
    if (submittingRef.current || !email) return;
    submittingRef.current = true;
    try { await resendConfirmation(email); } catch (e) { /* ignore */ }
    submittingRef.current = false;
  }, [email]);

  /* --------------------------------------------------- new password ---- */

  const doNewPassword = useCallback(async () => {
    const card = q('.np-card');
    const btn = card && card.querySelector('.fk-btn');
    if (!card || !btn || btn.classList.contains('busy')) return;
    const p1 = card.querySelector('#np-pw');
    const p2 = card.querySelector('#np-pw2');
    if (!p1 || !p2) return;
    const f1 = p1.closest('.fk-f');
    const f2 = p2.closest('.fk-f');
    markBad(f1, false);
    markBad(f2, false);
    if (p1.value.length < 8) { markBad(f1, true); p1.focus(); return; }
    if (p2.value !== p1.value) { markBad(f2, true); p2.focus(); return; }
    if (!recoveryVerified || authLinkError) {
      card.classList.add('exp');
      return;
    }
    if (submittingRef.current) return;
    submittingRef.current = true;
    busy(btn, true);
    try {
      const { error } = await updatePassword(p1.value);
      busy(btn, false);
      if (error) {
        markBad(f1, true);
        const alert = q('.np-al') || q('.fk-al');
        showAlert(alert, friendlyError(error, 'update the password'));
        return;
      }
      p1.value = '';
      p2.value = '';
      try { sessionStorage.removeItem('tw_recovery_verified'); } catch (e) { /* ignore */ }
      card.classList.add('done');
      const go = card.querySelector('.np-go');
      if (go) go.focus();
      setPasswordUpdated(true);
    } catch (err) {
      busy(btn, false);
      markBad(f1, true);
      showAlert(q('.np-al') || q('.fk-al'), friendlyError(err, 'update the password'));
    } finally {
      submittingRef.current = false;
    }
  }, [authLinkError, recoveryVerified]);

  /* ------------------------------------------------------- overrides --- */

  const overrides = useCallback((vals) => {
    switch (target.id) {
      case 'signIn':
        return { submit: () => doSignIn(vals) };
      case 'signUp':
        return { submit: () => doWaitlist(vals) };
      case 'forgotPassword':
        return { send: () => doForgot(vals), resend: () => doForgotResend(vals) };
      case 'checkEmail':
        return { resend: () => doConfirmResend(vals) };
      case 'resetPassword':
        return { save: () => doNewPassword() };
      default:
        return {};
    }
  }, [target.id, doSignIn, doWaitlist, doForgot, doForgotResend, doConfirmResend, doNewPassword]);

  /* ------------------------------------------------------ navigation --- */

  const FILE_MODE = {
    'sign-in.html': 'login',
    'sign-up.html': 'register',
    'forgot-password.html': 'forgot',
    'check-email.html': 'confirmation',
    'reset-password.html': 'recovery',
  };

  const onLinkClick = useCallback((event) => {
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey
        || event.shiftKey || event.altKey) return;
    const node = event.target;
    if (!node || typeof node.closest !== 'function') return;

    // Leaving the password-updated screen means entering the workspace.
    if (node.closest('.np-go') && passwordUpdated) {
      event.preventDefault();
      enterAfterReset();
      return;
    }
    const anchor = node.closest('a[href]');
    if (!anchor) return;
    const raw = anchor.getAttribute('href') || '';
    if (!raw) return;
    const anchorTarget = anchor.getAttribute('target');
    if (anchorTarget && anchorTarget !== '_self') return;
    if (/^(https?:|mailto:|tel:|\/\/)/i.test(raw)) return;
    if (raw.charAt(0) === '#') return;

    const name = raw.split('#')[0].replace(/^\.?\//, '');
    if (FILE_MODE[name]) {
      event.preventDefault();
      changeMode(FILE_MODE[name]);
      return;
    }
    // every other designed page belongs to the public site
    if (/\.html$/.test(name)) {
      event.preventDefault();
      try {
        const path = {
          'index.html': '/', 'platform.html': '/platform',
          'who-its-for.html': '/who-its-for', 'about.html': '/about',
          'security.html': '/security', 'faq.html': '/faq',
          'contact.html': '/contact', 'privacy.html': '/privacy',
          'terms.html': '/terms',
        }[name] || '/';
        sessionStorage.removeItem('tw_in_app');
        window.history.replaceState({}, '', path);
      } catch (e) { /* ignore */ }
      setRecovery(false);
      setShowLanding(true);
    }
  }, [changeMode, enterAfterReset, passwordUpdated, setRecovery, setShowLanding]);

  // The designed pages carry a "back to site" control outside the link map.
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onKey = (event) => { if (event.key === 'Escape' && authPage === 'forgot') changeMode('login'); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [authPage, changeMode]);

  void backToSite;

  return (
    <div className="tw-mk tw-auth" data-auth-page={displayMode}>
      <MarketingPage
        id={target.id}
        mod={target.mod}
        onLinkClick={onLinkClick}
        overrides={overrides}
      />
    </div>
  );
}
