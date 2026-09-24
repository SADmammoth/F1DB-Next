import { TeamChampionship } from '@/lib/services/OpenF1ApiService';

export type Team = TeamChampionship & {
  carImage: string;
};
