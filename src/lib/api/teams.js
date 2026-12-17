import { supabase } from '../supabase';

export function listForUser(userId) {
  return supabase
    .from('team_members')
    .select('team_id, teams ( id, name, join_code )')
    .eq('user_id', userId);
}

export function memberIds(teamId) {
  return supabase.from('team_members').select('user_id').eq('team_id', teamId);
}

export function getByJoinCode(code) {
  return supabase.from('teams').select('*').eq('join_code', code).maybeSingle();
}

export function addMember(teamId, userId) {
  return supabase.from('team_members').insert({ team_id: teamId, user_id: userId });
}
