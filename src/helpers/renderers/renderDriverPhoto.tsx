'use client';

import { Image } from 'antd';
import { Driver } from 'openf1-js';

export const renderDriverPhoto = (photo: string, { full_name }: Driver) => (
  <Image src={photo} alt={full_name} />
);
