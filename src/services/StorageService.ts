import { createStorage, Storage } from 'unstorage';
import netlifyStorage from 'unstorage/drivers/netlify-blobs';
import fsDriver from 'unstorage/drivers/fs';

let storage: Storage;

if (process.env.NODE_ENV === 'development') {
  storage = createStorage({ driver: fsDriver({ base: './tmp' }) });
} else if (process.env.NODE_ENV === 'production') {
  storage = createStorage({
    driver: netlifyStorage({
      name: 'tmp',
      siteID: process.env.SITE_ID,
      token: process.env.BLOBS_TOKEN,
    }),
  });
}
export const StorageService = {
  set: <T extends object>(key: string, value: T) => storage.setItem(key, value),
  get: <T extends object>(key: string) => storage.getItem<T>(key),
};
