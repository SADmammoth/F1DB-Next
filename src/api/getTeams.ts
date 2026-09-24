import { cacheLife } from 'next/cache';
import { CachingService, ResponseType } from '@/lib/services/CachingService';
import { Team } from '../lib/types/teams';
import { openF1Api } from './_api';

export async function getTeams(
  meetingKey: string
): Promise<ResponseType<Team[]>> {
  'use cache';
  cacheLife('days');

  // Stale-if-error
  const {
    results: teamsResults,
    cached: teamsCached,
    error: teamsError,
  } = await CachingService.cacheRequest(
    `teams_${meetingKey}_cache`,
    openF1Api.getTeamChampionship({
      meeting_key: meetingKey,
    })
  );

  if (teamsError && !teamsCached) {
    return {
      results: [],
      error: true,
      cached: false,
    };
  }

  return {
    results: teamsResults.map((team) => {
      const nameKey = team.team_name.toLocaleLowerCase().replaceAll(/\s/g, '');
      return {
        ...team,
        carImage: `https://media.formula1.com/image/upload/c_lfill,w_3392/q_auto/v1740000001/common/f1/2026/${nameKey}/2026${nameKey}carright.webp`,
      };
    }),
    error: teamsError,
    cached: teamsCached,
  };
}
