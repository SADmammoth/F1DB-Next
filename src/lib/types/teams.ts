import { TeamChampionship } from '@/lib/services/F1ApiService';

export type Team = TeamChampionship & {
  carImage: string;
};
