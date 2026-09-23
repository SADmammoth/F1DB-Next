import { Driver, SessionResult } from '@/app/lib/services/F1ApiService';

export type QualifyingGapData = {
  distanceToLeaderMeters: number;
  driver?: Driver;
  result: SessionResult;
  q3GapToLeader: number;
};

export type QualifyingGapGraphData = {
  distances: { x: number; y: number }[];
  scale: number;
  maxYOffset: number;
};
