// ============================================
// QCme – Supabase Configuration
// ============================================
const SUPABASE_URL  = 'https://uyjqlrzjlgxrpnjxyrwa.supabase.co';
const SUPABASE_KEY  = 'sb_publishable_Yw2UUPZAZhP9uV94h6BCtw_fX0WwmJw';

// Initialise the Supabase client (available globally as `_supabase`)
const { createClient } = supabase;
const _supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ── Helpers ───────────────────────────────────
/** Redirect to auth page if there is no active session */
async function requireAuth() {
  const { data: { session } } = await _supabase.auth.getSession();
  if (!session) {
    window.location.replace('auth.html');
  }
  return session;
}

/** Return current session or null */
async function getSession() {
  const { data: { session } } = await _supabase.auth.getSession();
  return session;
}

/** Set the avatar/initials in the navbar */
async function populateNavUser() {
  const session = await getSession();
  const avatarEl = document.getElementById('navAvatar');
  if (!avatarEl) return;

  if (session && session.user) {
    const email = session.user.email || '';
    const initials = email ? email[0].toUpperCase() : '?';
    avatarEl.textContent = initials;
    avatarEl.title = email;
  }
}

/** Sign out and redirect home */
async function signOut() {
  await _supabase.auth.signOut();
  window.location.replace('auth.html');
}
