import { F1ApiService, Driver, Session, Meeting } from './F1ApiService';
import { StorageService } from './StorageService';

const api = new F1ApiService();

export const DataService = {
  meetings: (scheduledOnly = false) => {
    const input = {
      year: '2026',
      ...(scheduledOnly && { ['date_end>']: new Date().toISOString() }),
    };
    const key = scheduledOnly ? 'scheduled' : 'all';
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
    const key = scheduledOnly ? 'scheduled' : 'all';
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
  drivers: () => {
    try {
      return api
        .getDrivers({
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
                (await StorageService.get<Driver[]>('drivers_cache')) ?? [],
            };
          }

          await StorageService.set('drivers', results);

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
