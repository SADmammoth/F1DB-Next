import { createStorage, Storage } from 'unstorage';
import vercelBlob from 'unstorage/drivers/vercel-blob';
import fsDriver from 'unstorage/drivers/fs';

let storage: Storage;

if (process.env.ENVIRONMENT === 'development') {
  storage = createStorage({ driver: fsDriver({ base: './tmp' }) });
} else if (process.env.NODE_ENV === 'production') {
  storage = createStorage({
    driver: vercelBlob({
      access: 'public',
    }),
  });
}
export const StorageService = {
  set: <T extends object>(key: string, value: T) =>
    storage.setItem(key, value, { allowOverwrite: true }),
  get: <T extends object>(key: string) => storage.getItem<T>(key),
};
