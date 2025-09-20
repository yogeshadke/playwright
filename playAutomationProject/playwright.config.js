
// playwright.config.js (ESM)
// Playwright configuration supporting multiple environments
import { defineConfig } from '@playwright/test';
import devConfig from './config/dev.config.js';
import stagingConfig from './config/staging.config.js';
import prodConfig from './config/prod.config.js';

const env = process.env.TEST_ENV || 'dev';
const configs = {
  dev: devConfig,
  staging: stagingConfig,
  prod: prodConfig,
};

export default defineConfig({
  ...configs[env],
  testDir: './tests',
});
