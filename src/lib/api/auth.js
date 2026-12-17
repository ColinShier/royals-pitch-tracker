import { supabase } from '../supabase';

export async function getSession() {
  const { data: { session } } = await supabase.auth.getSession();
  return session;
}

// Returns an unsubscribe function, so callers never touch the subscription object.
export function onAuthStateChange(callback) {
  const { data: { subscription } } = supabase.auth.onAuthStateChange(
    (event, session) => callback(event, session)
  );
  return () => subscription.unsubscribe();
}

export async function getUser() {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export function signIn({ email, password }) {
  return supabase.auth.signInWithPassword({ email, password });
}

export function signUp({ email, password }) {
  return supabase.auth.signUp({ email, password });
}

export function signOut() {
  return supabase.auth.signOut();
}

export function updatePassword(password) {
  return supabase.auth.updateUser({ password });
}
