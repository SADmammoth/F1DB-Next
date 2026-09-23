import { cacheLife } from 'next/cache';
import { getDrivers } from './getDrivers';
import { getLaps } from './getLaps';
import { getSessionResultsData } from './getSessionResultsData';
import { ResponseType } from '@/app/lib/services/CachingService';
import { SessionResultsData } from '../lib/types/sessionResults';
import { QualifyingGapData } from '../lib/types/gaps';

export async function getQualifyingGaps(
  sessionKey: string
): Promise<ResponseType<QualifyingGapData[]>> {
  'use cache';
  cacheLife('days');

  const {
    results: drivers,
    cached: driversCached,
    error: driversError,
  } = await getDrivers(sessionKey);
  const {
    results: sessionResults,
    cached: sessionResultsCached,
    error: sessionResultsError,
  } = await getSessionResultsData(sessionKey);
  const {
    results: laps,
    cached: lapsCached,
    error: lapsError,
  } = await getLaps(sessionKey);

  if (
    !(drivers instanceof Array) ||
    !(laps instanceof Array) ||
    !(sessionResults instanceof Array)
  ) {
    return {
      results: null,
      error: true,
      cached: false,
    };
  }

  const pole = sessionResults.find(({ position }) => position === 1);

  if (!pole || !(pole.duration instanceof Array)) {
    return {
      results: null,
      error: true,
      cached: false,
    };
  }

  const poleTime = pole.duration[2];
  const bestLap = laps.find(({ lap_duration }) => lap_duration === poleTime);

  if (!bestLap) {
    return {
      results: null,
      error: true,
      cached: false,
    };
  }

  const leaderStSpeed = bestLap.st_speed;

  const distances = sessionResults
    .toSorted((a, b) => a.position - b.position)
    .filter(
      (results): results is SessionResultsData & { gap_to_leader: number[] } =>
        results.gap_to_leader instanceof Array &&
        results.gap_to_leader[2] !== null
    )
    .map((result) => {
      const { driver_number, gap_to_leader } = result;
      const driver = drivers.find(
        (driver) => driver.driver_number === driver_number
      );
      const distanceToLeaderMeters =
        gap_to_leader[2] * ((leaderStSpeed * 1000) / 3600);
      return {
        distanceToLeaderMeters,
        driver,
        result,
        q3GapToLeader: gap_to_leader[2],
        carImage: `https://media.formula1.com/image/upload/c_lfill,w_3392/q_auto/v1740000001/common/f1/2026/${driver?.team_name}/2026${driver?.team_name}carleft.webp`,
      };
    });

  return {
    results: distances,
    error: driversError || lapsError || sessionResultsError,
    cached: driversCached || lapsCached || sessionResultsCached,
  };
}
