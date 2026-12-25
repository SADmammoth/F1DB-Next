import { Position } from '@/lib/services/OpenF1ApiService';

export type PositionData = Position & { type?: string };
export type PositionDataExtended = Omit<PositionData, 'date'> & {
  date: Date;
  color?: string;
  driverNameAcronym?: string;
  driverLastName?: string;
  lineVariantNumber?: number;
};

export type RacePositionsGraphData = {
  positionsDataExtended: PositionDataExtended[];
  safetyCarsDates: { date: Date[] }[];
  redFlagsDates: { date: Date[] }[];
  leaderLapsByDateMap: Map<Date, string>;
  pitPositions: PositionDataExtended[];
  raceEndTime: Date;
  dataByStartingPosition: Record<number, PositionDataExtended>;
  dataByFinalPosition: Record<number, PositionDataExtended>;
};
