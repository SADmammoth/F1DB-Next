import { cacheLife } from 'next/cache';
import { ResponseType } from '@/app/lib/services/CachingService';
import { getMeetings } from './getMeetings';
import { Meeting } from '@/app/lib/services/F1ApiService';

export async function getLastMeeting(): Promise<ResponseType<Meeting>> {
  'use cache';
  cacheLife('days');

  const { results, cached, error } = await getMeetings('PAST');

  if (error && !cached) {
    return {
      results: null,
      error: true,
      cached: false,
    };
  }

  const meetingsResultsSorted = results.toSorted(
    (a, b) =>
      new Date(b.date_start).valueOf() - new Date(a.date_start).valueOf()
  );

  const lastMeeting = meetingsResultsSorted[0];

  return { results: lastMeeting, error, cached };
}
