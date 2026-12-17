import { supabase } from '../supabase';

// Non-admins only ever see published rows (enforced by RLS as well).
export function listPublished() {
  return supabase
    .from('scheduled_games')
    .select('*')
    .eq('published', true)
    .order('game_date', { ascending: true });
}

export function listAll() {
  return supabase
    .from('scheduled_games')
    .select('*')
    .order('game_date', { ascending: true })
    .order('game_time', { ascending: true });
}

export function create(row) {
  return supabase.from('scheduled_games').insert(row).select().single();
}

export function update(id, fields) {
  return supabase.from('scheduled_games').update(fields).eq('id', id);
}

export function remove(id) {
  return supabase.from('scheduled_games').delete().eq('id', id);
}

export function publish(ids, publishedAt) {
  return supabase
    .from('scheduled_games')
    .update({ published: true, published_at: publishedAt })
    .in('id', ids);
}
