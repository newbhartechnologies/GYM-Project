import { defineConfig } from '@playwright/test'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'

export default defineConfig({
  testDir: './e2e',
  globalSetup: './e2e/setup.mjs',
  outputDir: join(tmpdir(),'fitstreak-browser-' + randomUUID()),
  use: {
    channel: process.env.FITSTREAK_BROWSER || 'chrome',
    baseURL: 'http://127.0.0.1:4181',
  },
})
