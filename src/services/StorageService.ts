import { createStorage } from 'unstorage';
import fsDriver from 'unstorage/drivers/fs';

const storage = createStorage({ driver: fsDriver({ base: './tmp' }) });

export const StorageService = {
  set: <T extends object>(key: string, value: T) => storage.setItem(key, value),
  get: <T extends object>(key: string) => storage.getItem<T>(key),
};
