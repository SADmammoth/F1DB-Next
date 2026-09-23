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
export type FilterSearchParam = 'ALL' | 'PAST' | 'SCHEDULED';
