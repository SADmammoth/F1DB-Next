import { cacheLife } from 'next/cache';
import { getLastSession } from './getLastSession';
import { getDrivers } from './getDrivers';

export async function getDriversForLastSession() {
  'use cache';
  cacheLife('days');

  const {
    results: lastSession,
    cached: lastSessionCached,
    error: lastSessionError,
  } = await getLastSession();

  if (lastSessionError && !lastSessionCached) {
    return {
      results: [],
      error: true,
      cached: false,
    };
  }

  const lastSessionKey = lastSession.session_key.toString();

  const {
    results: driversResults,
    cached: driversCached,
    error: driversError,
  } = await getDrivers(lastSessionKey);

  if (driversError && !driversCached) {
    return {
      results: [],
      error: true,
      cached: false,
    };
  }

  return {
    results: driversResults,
    error: lastSessionError || driversError,
    cached: lastSessionCached || driversCached,
  };
}
