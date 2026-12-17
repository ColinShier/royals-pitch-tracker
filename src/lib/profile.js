import { supabase } from './supabase';

// Entering this code on the Profile page grants admin access. Set VITE_ADMIN_CODE
// in .env (gitignored). With no code configured, the unlock form is inert — an
// empty env var must never match an empty input.
export function isValidAdminCode(input) {
  const code = (import.meta.env.VITE_ADMIN_CODE || '').trim();
  return code.length > 0 && input.trim() === code;
}

export const ADMIN_CODE_CONFIGURED = !!(import.meta.env.VITE_ADMIN_CODE || '').trim();

// Optional bootstrap list: these emails are admins even without a profile flag.
// Comma-separated in VITE_ADMIN_EMAILS. Leave unset to rely solely on
// profiles.is_admin, which is the durable mechanism.
export const ADMIN_EMAILS = (import.meta.env.VITE_ADMIN_EMAILS || '')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export function isAdminUser(email, profile) {
  return ADMIN_EMAILS.includes((email || '').toLowerCase()) || !!profile?.is_admin;
}

// Fetches the signed-in user and their profile row, creating the row if missing.
// Returns { user, profile }; profile is null if the profiles table doesn't exist yet.
export async function ensureProfile() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { user: null, profile: null };

  const { data: existing, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user.id)
    .maybeSingle();
  if (error) return { user, profile: null };
  if (existing) return { user, profile: existing };

  const { data: created } = await supabase
    .from('profiles')
    .insert({ user_id: user.id, email: user.email })
    .select()
    .single();
  return { user, profile: created || null };
}

export async function fetchProfiles() {
  const { data } = await supabase.from('profiles').select('*').order('email');
  return data || [];
}

export function displayName(email, profiles) {
  if (!email) return '';
  const p = (profiles || []).find((x) => x.email === email);
  return p?.username || email;
}
