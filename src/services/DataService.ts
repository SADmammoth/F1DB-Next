import { Session } from 'openf1-js';
import { F1ApiService } from './F1ApiService';
import { StorageService } from './StorageService';
import { Driver } from 'unstorage';

const api = new F1ApiService();

export const DataService = {
  events: () => {
    return api
      .getSessions({
        session_type: ['Race', 'Qualifying'],
        year: '2026',
      })
      .catch((error) => {
        console.error(error);
        return null;
      })
      .then(async (results) => {
        if (!results || typeof results === 'string') {
          return {
            cached: true,
            results: (await StorageService.get<Session[]>('events')) ?? [],
          };
        }

        await StorageService.set('events', results);
        return {
          cached: false,
          results,
        };
      });
  },
  drivers: () => {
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
            results: (await StorageService.get<Driver[]>('drivers')) ?? [],
          };
        }

        await StorageService.set('drivers', results);

        return {
          cached: false,
          results,
        };
      });
  },
};
