import { getSessions } from './getSessions';
import { getMeetings } from './getMeetings';
import {
  EventData,
  FilterSearchParam,
  SortSearchParam,
} from '../lib/types/events';
import { formatDate, weeksUntilMeeting } from '../lib/dateHelpers';
import { cacheLife } from 'next/cache';

export async function getMeetingData(
  filter?: FilterSearchParam,
  sort?: SortSearchParam
) {
  // 'use cache';
  // cacheLife('weeks');

  const {
    results: meetings,
    error: meetingsError,
    cached: meetingsCached,
  } = await getMeetings(filter);
  const {
    results: sessions,
    error: sessionsError,
    cached: sessionsCached,
  } = await getSessions({ filter });

  if (!(sessions instanceof Array) || !(meetings instanceof Array)) {
    return {
      results: [],
      error: true,
      cached: false,
    };
  }

  const sortedMeetings = sort === 'ASC' ? meetings : meetings.toReversed();

  const meetingsData: EventData[] = sortedMeetings.map(
    ({ meeting_key, meeting_name, country_name, date_start, location }) => ({
      meeting_key: meeting_key.toString(),
      meeting_name,
      country_name,
      location,
      date_start: formatDate(new Date(date_start)),
      date_relative_start: weeksUntilMeeting(new Date(date_start)),
      sessions: sessions
        .map(
          ({
            session_name,
            meeting_key,
            date_start,
            location,
            country_name,
            session_key,
          }) => ({
            meeting_key: meeting_key.toString(),
            session_key: session_key.toString(),
            session_name,
            date_start: formatDate(new Date(date_start)),
            location,
            country_name,
          })
        )
        .filter(
          ({ meeting_key: session_meeting_key }) =>
            meeting_key.toString() === session_meeting_key
        ),
    })
  );

  return {
    results: meetingsData,
    error: sessionsError || meetingsError,
    cached: sessionsCached || meetingsCached,
  };
}
