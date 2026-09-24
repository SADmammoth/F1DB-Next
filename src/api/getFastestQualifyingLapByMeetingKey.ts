import { cacheLife } from 'next/cache';
import { FastestLapData } from '@/lib/types/events';
import { timeStringToMS } from '@/lib/dateHelpers';
import { getAllQualifyingResultsByCircuit } from './getAllQualifyingResultsByCircuit';
import { getMeetingByKey } from './getMeetingByKey';
import { ResponseType } from '@/lib/services/CachingService';

export async function getFastestQualifyingLapByMeetingKey(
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

  let fastestQualifyingLap: FastestLapData | null = null;
  let page = 0;
  let total = 0;

  do {
    const {
      results: qualifyingResults,
      cached: qualifyingCached,
      error: qualifyingError,
    } = await getAllQualifyingResultsByCircuit(
      meeting.circuit_key.toString(),
      100,
      page * 100
    );
    page++;

    if (qualifyingError && !qualifyingCached) {
      return {
        results: null,
        error: true,
        cached: false,
      };
    }

    total = qualifyingResults?.MRData.total;

    const qualifyingSessions = qualifyingResults?.MRData.RaceTable.Races ?? [];

    for (const { QualifyingResults, date } of qualifyingSessions) {
      for (const { Q1, Q2, Q3, position, Driver } of QualifyingResults) {
        const laps = [
          { time: Q1, key: 'Q1' },
          { time: Q2, key: 'Q2' },
          { time: Q3, key: 'Q3' },
        ];
        for (const { time, key } of laps) {
          if (!time) {
            continue;
          }

          if (
            !fastestQualifyingLap ||
            timeStringToMS(time) < fastestQualifyingLap.timeMS
          ) {
            fastestQualifyingLap = {
              time: time,
              timeMS: timeStringToMS(time),
              driverName: `${Driver.givenName} ${Driver.familyName}`,
              date: new Date(date),
              details: `${key}, P${position}`,
            };
          }
        }
      }
    }
  } while (page * 100 < total);

  if (!fastestQualifyingLap) {
    return {
      results: fastestQualifyingLap,
      error: true,
      cached: false,
    };
  }

  return {
    results: fastestQualifyingLap,
    error: false,
    cached: false,
  };
}
