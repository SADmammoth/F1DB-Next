import { CachingService } from './CachingService';
import { F1ApiService } from './F1ApiService';

const api = new F1ApiService();

export const DataService = {
  meetings: (
    mode: 'ALL' | 'SCHEDULED' | 'PAST' = 'ALL',
    meetingKey: string | null = null
  ) => {
    let dateFilter = {};

    switch (mode) {
      case 'SCHEDULED':
        dateFilter = { ['date_end>']: new Date().toISOString() };
        break;
      case 'PAST':
        dateFilter = { ['date_end<']: new Date().toISOString() };
        break;
    }
    const input = {
      year: '2026',
      ...dateFilter,
      ...(meetingKey && { meeting_key: meetingKey }),
    };
    return CachingService.cacheRequest(
      `meetings_${mode}_${meetingKey}_cache`,
      api.getMeetings(input)
    );
  },
  sessions: (meetingId?: string, scheduledOnly = false) => {
    const input = {
      // year: '2026',
      ...(scheduledOnly && { ['date_end>']: new Date().toISOString() }),
      ...(meetingId && { meeting_key: meetingId }),
    };
    const key = scheduledOnly ? 'scheduled' + meetingId : 'all' + meetingId;
    return CachingService.cacheRequest(
      `sessions_${key}_cache`,
      api.getSessions(input)
    );
  },
  drivers: (
    meetingKey: string | null = null,
    numbers: string[] | null = null,
    session_key: string | null = null
  ) => {
    const key = `${meetingKey}_${session_key}_${numbers?.join('_')}`;
    return CachingService.cacheRequest(
      `drivers_${key}_cache`,
      api.getDrivers({
        meeting_key: meetingKey ?? 'latest',
        session_key: session_key,
        ...(numbers && { driver_number: numbers }),
      })
    );
  },
  teams: (meeting_key: string) => {
    return CachingService.cacheRequest(
      `teams_${meeting_key}_cache`,
      api.getTeamChampionship({
        meeting_key,
      })
    );
  },
  sessionResults: (sessionKeys: string[]) => {
    return CachingService.cacheRequest(
      `session_results_${sessionKeys?.join(',')}`,
      api.getSessionResult({
        session_key: sessionKeys,
      })
    );
  },
  positionStats: (session_key: string) => {
    return CachingService.cacheRequest(
      `position_${session_key}`,
      api.getPosition({
        session_key,
      })
    );
  },
  raceControl: (session_key: string, category: string[]) => {
    return CachingService.cacheRequest(
      `race_control_${category.join('_')}_${session_key}`,
      api.getRaceControl({
        category,
        session_key,
      })
    );
  },
  laps: (session_key: string) => {
    return CachingService.cacheRequest(
      `laps_${session_key}`,
      api.getLaps({
        session_key,
      })
    );
  },
  pits: (session_key: string) => {
    return CachingService.cacheRequest(
      `pits_${session_key}`,
      api.getPit({
        session_key,
      })
    );
  },
  intervals: (session_key: string) => {
    return CachingService.cacheRequest(
      `intervals_${session_key}`,
      api.getIntervals({
        session_key,
      })
    );
  },
};
