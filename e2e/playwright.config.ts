import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({

  features: 'features/*.*feature',
  steps: 'steps/**.js',
});

export default defineConfig({
  testDir,\n  timeout: 30000,\n  retries: 1,\n  reporter: [\n    ['list'],\n    ['github'],\n    ['html', { open: 'never' }],\n    ['json', { outputFile: 'results/results.json' }],\n  ],\n  use: { baseURL: 'http://127.0.0.1:4173', trace: 'retain-on-failure', screenshot: 'only-on-failure' },\n  webSErver: { command: 'npx http-server .. -a 127.0.0.1 -p http://127.0.0.1:4173 -c-1 -s', url: 'http://127.0.0.1:4173', reuseExistingServer: !process.env.CI, timeout: 60000 },
});