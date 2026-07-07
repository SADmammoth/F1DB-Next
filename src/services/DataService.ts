import {
  F1ApiService,
  Driver,
  Session,
  Meeting,
  TeamChampionship,
  SessionResult,
} from './F1ApiService';
import { StorageService } from './StorageService';

const api = new F1ApiService();

export const DataService = {
  meetings: (scheduledOnly = false, meetingKey: string | null = null) => {
    const input = {
      year: '2026',
      ...(scheduledOnly && { ['date_end>']: new Date().toISOString() }),
      ...(meetingKey && { meeting_key: meetingKey }),
    };
    const key = scheduledOnly ? 'scheduled' + meetingKey : 'all' + meetingKey;
    try {
      return api
        .getMeetings(input)
        .catch((error) => {
          console.error(error);
          return null;
        })
        .then(async (results) => {
          if (!results || typeof results === 'string') {
            return {
              cached: true,
              results:
                (await StorageService.get<Meeting[]>(`meetings${key}_cache`)) ??
                [],
            };
          }

          await StorageService.set(`meetings${key}`, results);
          return {
            cached: false,
            results,
          };
        });
    } catch (e) {
      return {
        cached: false,
        results: [],
      };
    }
  },
  sessions: (meetingId?: string, scheduledOnly = false) => {
    const input = {
      session_type: ['Race', 'Qualifying'],
      year: '2026',
      ...(scheduledOnly && { ['date_end>']: new Date().toISOString() }),
      ...(meetingId && { meeting_key: meetingId }),
    };
    const key = scheduledOnly ? 'scheduled' + meetingId : 'all' + meetingId;
    try {
      return api
        .getSessions(input)
        .catch((error) => {
          console.error(error);
          return null;
        })
        .then(async (results) => {
          if (!results || typeof results === 'string') {
            return {
              cached: true,
              results:
                (await StorageService.get<Session[]>(`sessions${key}_cache`)) ??
                [],
            };
          }

          await StorageService.set(`sessions${key}`, results);
          return {
            cached: false,
            results,
          };
        });
    } catch (e) {
      return {
        cached: false,
        results: [],
      };
    }
  },
  drivers: (
    meetingKey: string | null = null,
    numbers: string[] | null = null
  ) => {
    try {
      return api
        .getDrivers({
          meeting_key: meetingKey ?? 'latest',
          ...(numbers && { driver_number: numbers }),
        })
        .catch((error) => {
          console.error(error);
          return null;
        })
        .then(async (results) => {
          if (!results || typeof results === 'string') {
            return {
              cached: true,
              results:
                (await StorageService.get<Driver[]>(
                  'drivers_cache_' + numbers?.join(',')
                )) ?? [],
            };
          }

          await StorageService.set(
            'drivers_cache_' + numbers?.join(','),
            results
          );

          return {
            cached: false,
            results,
          };
        });
    } catch (e) {
      return {
        cached: false,
        results: [],
      };
    }
  },
  teams: () => {
    try {
      return api
        .getTeamChampionship({
          meeting_key: 'latest',
        })
        .catch((error) => {
          console.error(error);
          return null;
        })
        .then(async (results) => {
          if (!results || typeof results === 'string') {
            return {
              cached: true,
              results:
                (await StorageService.get<TeamChampionship[]>('teams')) ?? [],
            };
          }

          await StorageService.set('teams', results);

          return {
            cached: false,
            results,
          };
        });
    } catch (e) {
      return {
        cached: false,
        results: [],
      };
    }
  },
  sessionResults: (sessionKeys: string[]) => {
    try {
      return api
        .getSessionResult({
          session_key: sessionKeys,
        })
        .catch((error) => {
          console.error(error);
          return null;
        })
        .then(async (results) => {
          if (!results || typeof results === 'string') {
            return {
              cached: true,
              results:
                (await StorageService.get<SessionResult[]>(
                  `session_results_${sessionKeys?.join(',')}`
                )) ?? [],
            };
          }

          await StorageService.set(
            `session_results_${sessionKeys?.join(',')}`,
            results
          );

          return {
            cached: false,
            results,
          };
        });
    } catch (e) {
      return {
        cached: false,
        results: [],
      };
    }
  },
};
