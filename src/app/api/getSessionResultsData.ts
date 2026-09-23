import { cacheLife } from 'next/cache';
import { getSessionsResults } from './getSessionsResults';
import { getDrivers } from './getDrivers';
import { formatGap, formatLapTime } from '@/app/lib/dateHelpers';
import { SessionResultsData } from '../lib/types/sessionResults';
import { ResponseType } from '@/app/lib/services/CachingService';

export async function getSessionResultsData(
  sessionKey: string
): Promise<ResponseType<SessionResultsData[]>> {
  'use cache';
  cacheLife('weeks');

  const {
    results: sessionResults,
    error: sessionResultsError,
    cached: sessionResultsCached,
  } = await getSessionsResults([sessionKey]);

  const {
    results: drivers,
    error: driversError,
    cached: driversCached,
  } = await getDrivers(sessionKey);

  if (!(sessionResults instanceof Array) || !(drivers instanceof Array)) {
    return {
      error: true,
      cached: sessionResultsError || driversError,
      results: [],
    };
  }

  const isQualifying = sessionResults[0].duration instanceof Array;

  const sessionResultsData = sessionResults.map((sessionResult) => {
    const driver = drivers.find(
      ({ driver_number }) => driver_number === sessionResult.driver_number
    );
    const lapTimes =
      sessionResult.duration instanceof Array ? sessionResult.duration : [];

    const gapToLeader = sessionResult.gap_to_leader;
    let gapToLeaderFormatted;

    if (sessionResult.dnf) {
      gapToLeaderFormatted = 'DNF';
    } else if (sessionResult.dns) {
      gapToLeaderFormatted = 'DNS';
    } else if (sessionResult.dsq) {
      gapToLeaderFormatted = 'DSQ';
    } else if (typeof gapToLeader === 'number') {
      if (gapToLeader === 0) {
        gapToLeaderFormatted = '-';
      } else {
        gapToLeaderFormatted = formatGap(gapToLeader);
      }
    }

    return {
      ...sessionResult,
      position: sessionResult.position ?? 'NC',
      driverName: driver?.full_name,
      ...(isQualifying && {
        Q1: lapTimes[0] ? formatLapTime(lapTimes[0]) : '',
        Q2: lapTimes[1] ? formatLapTime(lapTimes[1]) : '',
        Q3: lapTimes[2] ? formatLapTime(lapTimes[2]) : '',
      }),
      gapToLeaderFormatted,
    };
  });

  return {
    results: sessionResultsData,
    cached: sessionResultsCached || driversCached,
    error: sessionResultsError || driversError,
  };
}
