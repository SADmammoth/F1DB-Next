import { Meeting } from '@/lib/services/OpenF1ApiService';
import { openF1Api } from './_api';
import { CachingService } from '@/lib/services/CachingService';
import { cacheLife } from 'next/cache';

async function meetingRequest(circuitKey: string): Promise<Meeting | string> {
  const meetings = await openF1Api.getMeetings({ circuit_key: circuitKey });

  if (!(meetings instanceof Array) || meetings.length === 0) {
    return 'Not found';
  }

  return meetings[0];
}

export async function getMeetingByCircuitKey(circuitKey: string) {
  'use cache';
  cacheLife('weeks');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `meeting_by_circuit_${circuitKey}_cache`,
    meetingRequest(circuitKey)
  );
}
