/* One place that writes a waitlist signup.
 *
 * The site collects waitlist entries in three places - the dialog on the
 * homepage, the short form at the foot of the homepage, and the sign-up page -
 * and they all land here so a row never depends on which button was pressed.
 *
 * `name`, `kind` and `accounts` are only stored if the table has those
 * columns. Until the migration in sql/waitlist-details.sql is applied the
 * insert falls back to email and source, so a visitor is never turned away by
 * a column that is not there yet.
 */
import { supabase } from './supabase';

function isDuplicate(error) {
  const raw = String((error && error.message) || '').toLowerCase();
  return (error && error.code === '23505') || raw.includes('duplicate');
}

function isMissingColumn(error) {
  if (!error) return false;
  const raw = String(error.message || '').toLowerCase();
  return error.code === '42703' || error.code === 'PGRST204'
    || raw.includes('could not find') || raw.includes('schema cache')
    || (raw.includes('column') && raw.includes('does not exist'));
}

/**
 * @returns {{ok: boolean, duplicate: boolean}} ok is false only when the row
 * could not be stored for a reason worth showing the visitor.
 */
export async function saveWaitlist({ email, name, kind, accounts, source = 'site' }) {
  const clean = String(email || '').trim().toLowerCase();
  if (!clean) return { ok: false, duplicate: false };

  const base = { email: clean, source };
  const detailed = Object.assign({}, base);
  if (name) detailed.name = String(name).trim().slice(0, 150);
  if (kind) detailed.kind = kind;
  if (accounts) detailed.accounts = accounts;

  try {
    let { error } = await supabase.from('waitlist').insert(detailed);
    if (error && isDuplicate(error)) return { ok: true, duplicate: true };
    if (error && isMissingColumn(error) && detailed !== base) {
      ({ error } = await supabase.from('waitlist').insert(base));
      if (error && isDuplicate(error)) return { ok: true, duplicate: true };
    }
    if (error) return { ok: false, duplicate: false };
    return { ok: true, duplicate: false };
  } catch (e) {
    return { ok: false, duplicate: false };
  }
}

/** One signup a minute per browser, so a stuck finger cannot fill the table. */
export function waitlistThrottled() {
  try {
    const last = Number(localStorage.getItem('tw_waitlist_last') || 0);
    if (last && Date.now() - last < 60000) return true;
    localStorage.setItem('tw_waitlist_last', String(Date.now()));
  } catch (e) { /* storage unavailable - let it through */ }
  return false;
}

export default saveWaitlist;
