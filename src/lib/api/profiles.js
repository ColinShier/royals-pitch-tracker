import { supabase } from '../supabase';

export function getByUserId(userId) {
  return supabase.from('profiles').select('*').eq('user_id', userId).maybeSingle();
}

export function create(profile) {
  return supabase.from('profiles').insert(profile).select().single();
}

export function upsert(profile) {
  return supabase.from('profiles').upsert(profile).select().single();
}

export function list() {
  return supabase.from('profiles').select('*').order('email');
}
