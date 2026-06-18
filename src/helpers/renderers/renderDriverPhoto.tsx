'use client';

import { Driver } from '../../services/F1ApiService';

import { Image } from 'antd';

export const renderDriverPhoto = (photo: string, { full_name }: Driver) => (
  <Image src={photo} alt={full_name} />
);
