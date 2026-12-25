import { Meeting } from '../services/OpenF1ApiService';
import { SessionsData } from './sessions';

export type EventData = {
  meeting_key: string;
  meeting_name: string;
  country_name: string;
  date_start: string;
  sessions: SessionsData[];
  location: string;
};

export type SortSearchParam = 'ASC' | 'DESC';
export type FilterSearchParam =
  | 'ALL'
  | 'PAST'
  | 'SCHEDULED'
  | 'PAST_AND_STARTED';

export type FastestLapData = {
  time: string;
  timeMS: number;
  driverName: string;
  date: Date;
  details?: string;
};

export type MeetingDetailsData = Meeting & {
  fastestRaceLap?: FastestLapData | null;
  fastestQualifyingLap?: FastestLapData | null;
};
