'use client';

import { TeamChampionship } from '../../services/F1ApiService';

import { Image } from 'antd';

export const renderCarPhoto = (
  photo: string,
  { team_name }: TeamChampionship
) => <Image src={photo} width='200px' alt={team_name} />;
