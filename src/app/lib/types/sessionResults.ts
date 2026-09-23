import { SessionResult } from '@/app/lib/services/F1ApiService';

export type SessionResultsData = SessionResult & {
  position?: number | 'NC';
  driverName?: string;
  Q1?: string;
  Q2?: string;
  Q3?: string;
  gapToLeaderFormatted?: string;
};
