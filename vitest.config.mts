import { defineConfig } from 'vitest/config'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    environment: 'node',
    env: {
      DATABASE_URL: process.env.TEST_DATABASE_URL ?? 'postgres://dnd:dnd@127.0.0.1:5432/dnd_test',
      PAYLOAD_SECRET: 'test-secret-not-for-production',
    },
    fileParallelism: false,
    hookTimeout: 120_000,
    include: ['tests/unit/**/*.spec.ts', 'tests/int/**/*.int.spec.ts'],
    testTimeout: 60_000,
  },
})
