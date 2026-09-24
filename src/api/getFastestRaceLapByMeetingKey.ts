import { cacheLife } from 'next/cache';
import { getMeetingByCircuitKey } from './getMeetingByCircuitKey';
import { getAllFastestLapsByCircuit } from './getAllFastestLapsByCircuit';
import { FastestLapData } from '@/lib/types/events';
import { timeStringToMS } from '@/lib/dateHelpers';
import { getMeetingByKey } from './getMeetingByKey';
import { ResponseType } from '@/lib/services/CachingService';

export async function getFastestRaceLapByMeetingKey(
  meetingKey: string
): Promise<ResponseType<FastestLapData>> {
  'use cache';
  cacheLife('days');

  const {
    results: meeting,
    cached: meetingCached,
    error: meetingError,
  } = await getMeetingByKey(meetingKey);

  if (meetingError && !meetingCached) {
    return {
      results: null,
      error: true,
      cached: false,
    };
  }

  const {
    results: fastestLapsResults,
    error: fastestLapsError,
    cached: fastestLapsCached,
  } = await getAllFastestLapsByCircuit(meeting.circuit_key.toString());

  if (fastestLapsError && !fastestLapsCached) {
    return {
      results: null,
      error: true,
      cached: false,
    };
  }

  const races = fastestLapsResults?.MRData.RaceTable.Races ?? [];
  let fastestRaceLap: FastestLapData | null = null;

  for (const { date, Results } of races) {
    const { FastestLap, Driver } = Results[0];
    if (!FastestLap || !Driver) {
      continue;
    }

    if (
      !fastestRaceLap ||
      timeStringToMS(FastestLap.Time.time) < fastestRaceLap.timeMS
    ) {
      fastestRaceLap = {
        time: FastestLap.Time.time,
        timeMS: timeStringToMS(FastestLap.Time.time),
        driverName: `${Driver.givenName} ${Driver.familyName}`,
        date: new Date(date),
      };
    }
  }

  if (!fastestRaceLap) {
    return {
      results: null,
      error: true,
      cached: false,
    };
  }

  return {
    results: fastestRaceLap,
    error: meetingError || fastestLapsError,
    cached: meetingCached || fastestLapsCached,
  };
}
