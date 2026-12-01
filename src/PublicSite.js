// The public side of Tawaslo: the marketing pages and the sign-in screens.
//
// It exists so a visitor can be served without the workspace. Everything the
// workspace needs — the dashboard, the editors, the charts — is the bulk of
// this app and none of it belongs in the download for someone reading the
// pricing page. App.js decides between this and the workspace before either
// is imported; the moment someone is actually going in, the workspace is
// fetched and takes over.
//
// Both screens below are plain prop-driven components, the same ones the
// workspace renders, so nothing about the public pages behaves differently
// here. Keep it that way: no workspace imports in this file.
import { useCallback, useEffect, useState } from 'react';
import MarketingExperience from './MarketingExperience';
import AuthExperience from './AuthExperience';
import { supabase } from './supabase';

export default function PublicSite({ onEnterApp = () => {} }) {
  // null means the marketing pages; anything else is an auth screen
  const [authPage, setAuthPage] = useState(null);
  const [isAuthed, setIsAuthed] = useState(false);

  // Whether a session exists only changes what the header offers ("Sign in"
  // versus going straight in). The pages render immediately either way.
  useEffect(() => {
    let alive = true;
    supabase.auth.getSession()
      .then(({ data }) => { if (alive && data && data.session) setIsAuthed(true); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  // Going into the workspace. The marker is the same one the workspace reads
  // on boot, so it opens on the dashboard rather than bouncing to the site.
  const enter = useCallback(() => {
    try { sessionStorage.setItem('tw_in_app', '1'); } catch (e) { /* ignore */ }
    onEnterApp();
  }, [onEnterApp]);

  const openAuth = useCallback((mode) => {
    if (isAuthed) { enter(); return; }
    try { sessionStorage.setItem('tw_auth_origin', window.location.href); } catch (e) { /* ignore */ }
    setAuthPage(mode === 'register' ? 'register' : 'login');
  }, [isAuthed, enter]);

  // Leaving the auth screens returns to the page the visitor came from.
  const backToSite = useCallback(() => {
    try {
      const origin = sessionStorage.getItem('tw_auth_origin');
      sessionStorage.removeItem('tw_auth_origin');
      if (origin) {
        const url = new URL(origin, window.location.origin);
        if (url.origin === window.location.origin) {
          window.history.replaceState(null, '', url.pathname + url.search + url.hash);
        }
      }
    } catch (e) { /* ignore */ }
    setAuthPage(null);
  }, []);

  if (authPage) {
    return (
      <AuthExperience
        authPage={authPage}
        setAuthPage={setAuthPage}
        setIsAuthed={(value) => { if (value) enter(); }}
        setRecovery={(value) => { if (value) enter(); }}
        setShowLanding={(show) => { if (show) backToSite(); }}
      />
    );
  }

  return (
    <MarketingExperience
      onAuthPage={openAuth}
      onGetStarted={() => openAuth('register')}
      onLogin={() => openAuth('login')}
      isAuthenticated={isAuthed}
    />
  );
}
