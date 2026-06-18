import type { CapacitorConfig } from '@capacitor/cli';

import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

const config: CapacitorConfig = {
  appId: 'com.example.com.f1db',
  appName: 'f1-db',
  webDir: 'out',
  server: {
    url: process.env.NETLIFY_SITE_URL,
    cleartext: false,
  },
};

export default config;
