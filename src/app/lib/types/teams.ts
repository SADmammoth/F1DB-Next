import { TeamChampionship } from '@/app/lib/services/F1ApiService';

export type Team = TeamChampionship & {
  carImage: string;
};
