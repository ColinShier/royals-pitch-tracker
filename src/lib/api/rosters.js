import { supabase } from '../supabase';

export function listForGame(gameId) {
  return supabase.from('rosters').select('*').eq('game_id', gameId).order('batting_order');
}

export function create(player) {
  return supabase.from('rosters').insert(player).select().single();
}

export function createMany(players) {
  return supabase.from('rosters').insert(players);
}

export function update(rosterId, fields) {
  return supabase.from('rosters').update(fields).eq('id', rosterId);
}

export function remove(rosterId) {
  return supabase.from('rosters').delete().eq('id', rosterId);
}
