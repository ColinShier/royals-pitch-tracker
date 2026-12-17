import * as teamsApi from './api/teams';

// Teams the given user belongs to. Returns [] if the teams tables don't exist yet.
export async function fetchMyTeams(userId) {
  if (!userId) return [];
  const { data, error } = await teamsApi.listForUser(userId);
  if (error) return [];
  return (data || []).map((r) => r.teams).filter(Boolean);
}

// user_ids of everyone on a team
export async function fetchTeamMemberIds(teamId) {
  if (!teamId) return [];
  const { data, error } = await teamsApi.memberIds(teamId);
  if (error) return [];
  return (data || []).map((r) => r.user_id);
}

// Join a team by its code. Returns { team } on success or { error } with a message.
export async function joinTeamByCode(code, userId) {
  const { data: team, error } = await teamsApi.getByJoinCode(code);
  if (error) return { error: error.message };
  if (!team) return { error: 'No team found for that code.' };

  const { error: insErr } = await teamsApi.addMember(team.id, userId);
  // Already a member is fine
  if (insErr && !/duplicate|unique/i.test(insErr.message)) return { error: insErr.message };
  return { team };
}
