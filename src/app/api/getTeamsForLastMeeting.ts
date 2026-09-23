import { cacheLife } from 'next/cache';
import { ResponseType } from '@/app/lib/services/CachingService';
import { Team } from '../lib/types/teams';
import { getLastMeeting } from './getLastMeeting';
import { getTeams } from './getTeams';

export async function getTeamsForLastMeeting(): Promise<ResponseType<Team[]>> {
  'use cache';
  cacheLife('days');

  const {
    results: lastMeeting,
    cached: lastMeetingCached,
    error: lastMeetingError,
  } = await getLastMeeting();

  if (lastMeetingError && !lastMeetingCached) {
    return {
      results: [],
      error: true,
      cached: false,
    };
  }

  const lastMeetingKey = lastMeeting.meeting_key.toString();

  const {
    results: teamsResults,
    cached: teamsCached,
    error: teamsError,
  } = await getTeams(lastMeetingKey);

  if (teamsError && !teamsCached) {
    return {
      results: [],
      error: true,
      cached: false,
    };
  }

  return {
    results: teamsResults,
    error: lastMeetingError || teamsError,
    cached: lastMeetingCached || teamsCached,
  };
}
