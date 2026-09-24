import { cacheLife } from 'next/cache';
import { CachingService, ResponseType } from '@/lib/services/CachingService';
import { jolpicaF1Api } from './_api';
import { getMeetingByCircuitKey } from './getMeetingByCircuitKey';
import {
  JolpicaResponseType,
  JoplicaQualifyingResults,
} from '@/lib/services/JolpicaF1ApiService';

export async function getAllQualifyingResultsByCircuit(
  circuitKey: string,
  limit?: number,
  offset?: number
): Promise<
  ResponseType<
    JolpicaResponseType<{ QualifyingResults: JoplicaQualifyingResults[] }>
  >
> {
  'use cache';
  cacheLife('days');

  const {
    results: meetingResults,
    cached: meetingCached,
    error: meetingError,
  } = await getMeetingByCircuitKey(circuitKey);

  if (meetingError && !meetingCached) {
    return {
      results: null,
      error: true,
      cached: false,
    };
  }

  // Stale-if-error
  return await CachingService.cacheRequest(
    `fastestLaps_by_circuit_${circuitKey}_cache_${limit}_${offset}`,
    jolpicaF1Api.getQualifyingResults(
      {
        circuits: meetingResults.circuit_short_name.toLowerCase(),
      },
      limit,
      offset
    )
  );
}
