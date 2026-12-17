import { supabase } from '../supabase';

export function get(gameId) {
  return supabase.from('games').select('*').eq('id', gameId).single();
}

export function listAll() {
  return supabase.from('games').select('*').order('date', { ascending: false });
}

// Games this user logged or is assigned to score.
export function listForUser(email) {
  return supabase
    .from('games')
    .select('*')
    .or(`logged_by.eq.${email},assigned_to.eq.${email}`)
    .order('date', { ascending: false });
}

export function create(game) {
  return supabase.from('games').insert(game).select().single();
}

export function update(gameId, fields) {
  return supabase.from('games').update(fields).eq('id', gameId);
}

export function remove(gameId) {
  return supabase.from('games').delete().eq('id', gameId);
}

// Per-game pitch and inning totals, aggregated in the database.
export function summaries(gameIds) {
  const ids = gameIds.length > 0 ? gameIds : ['00000000-0000-0000-0000-000000000000'];
  return supabase
    .from('game_pitch_summary')
    .select('game_id, pitch_count, inning_count')
    .in('game_id', ids);
}
