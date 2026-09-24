import { JolpicaF1ApiService } from '@/lib/services/JolpicaF1ApiService';
import { OpenF1ApiService } from '@/lib/services/OpenF1ApiService';

export const openF1Api = new OpenF1ApiService();
export const jolpicaF1Api = new JolpicaF1ApiService();
