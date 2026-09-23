import { cacheLife } from 'next/cache';
import { CarData } from '../lib/types/carData';
import { ResponseType } from '@/app/lib/services/CachingService';

export async function getCarData(): Promise<ResponseType<CarData>> {
  'use cache';
  cacheLife('weeks');

  // FIXME: Retrieve from API
  return {
    results: {
      carLengthMeters: 5.5,
      carWidthMeters: 1.86,
      carHeightMeters: 0.97,
    },
    error: false,
    cached: false,
  };
}
