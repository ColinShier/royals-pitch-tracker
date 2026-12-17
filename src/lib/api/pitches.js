import { supabase } from '../supabase';

export function listForGame(gameId, { ascending = true } = {}) {
  return supabase
    .from('pitches')
    .select('*')
    .eq('game_id', gameId)
    .order('pitch_number', { ascending });
}

export function listForBatter(gameId, batter) {
  return supabase
    .from('pitches')
    .select('*')
    .eq('game_id', gameId)
    .eq('batter', batter)
    .order('pitch_number', { ascending: true });
}

export function create(pitch) {
  return supabase.from('pitches').insert(pitch).select().single();
}

export function update(pitchId, fields) {
  return supabase.from('pitches').update(fields).eq('id', pitchId);
}

export function remove(pitchId) {
  return supabase.from('pitches').delete().eq('id', pitchId);
}

export function removeForGame(gameId) {
  return supabase.from('pitches').delete().eq('game_id', gameId);
}

// Counting client-side truncates past the row cap; prefer games.summaries().
export function countsForGames(gameIds) {
  const ids = gameIds.length > 0 ? gameIds : ['00000000-0000-0000-0000-000000000000'];
  return supabase.from('pitches').select('game_id, inning').in('game_id', ids).limit(10000);
}
