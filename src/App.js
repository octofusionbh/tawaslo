// Which half of Tawaslo this visit needs, decided before either is imported.
//
// The workspace is most of this app's code. A visitor reading the homepage or
// the pricing page never opens it, so it is a lazy import: the public site
// ships on its own and the workspace is fetched only when someone is actually
// going in — following a sign-in link, returning to the app in this tab, or
// signing in from the public site.
import { Suspense, lazy, useCallback, useState } from 'react';
import PublicSite from './PublicSite';

const Workspace = lazy(() => import('./TawasaloApp'));

const PUBLIC_PATHS = ['/', '/platform', '/who-its-for', '/pricing', '/about',
                      '/security', '/faq', '/contact', '/privacy', '/terms'];

function wantsWorkspace() {
  if (typeof window === 'undefined') return true;
  try {
    // A sign-in, confirmation or password-reset link carries its session in
    // the URL and is handled inside the workspace.
    const query = window.location.search || '';
    const hash = window.location.hash || '';
    if (/[?&](code|token_hash|type)=/.test(query)) return true;
    if (/access_token=|type=recovery/.test(hash)) return true;
    // The admin console is a separate host with its own login.
    if (/^admin\./i.test(window.location.hostname)) return true;
    // Already inside the app in this tab.
    if (sessionStorage.getItem('tw_in_app') === '1') return true;
    const path = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
    return !PUBLIC_PATHS.includes(path);
  } catch (e) {
    // If anything about the location cannot be read, serve the full app rather
    // than guess wrong and strand someone outside their workspace.
    return true;
  }
}

export default function App() {
  const [workspace, setWorkspace] = useState(wantsWorkspace);
  const enterWorkspace = useCallback(() => setWorkspace(true), []);

  if (!workspace) return <PublicSite onEnterApp={enterWorkspace} />;
  return (
    <Suspense fallback={null}>
      <Workspace />
    </Suspense>
  );
}
