import type { KnipConfig } from 'knip'

const config: KnipConfig = {
  entry: ['src/index.ts', 'src/elements/index.ts', 'src/persister/index.ts', 'test/**/*.test.ts'],
  project: ['src/**/*.ts', 'test/**/*.ts'],
  ignoreExportsUsedInFile: true,
}

export default config
