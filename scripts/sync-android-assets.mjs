import { readdirSync, rmSync, mkdirSync, cpSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';

/**
 * Places the Vite build into the Android app's assets so the APK serves the
 * calendar from disk with no network access.
 *
 * Run through `npm run build:android` (builds, then runs this).
 */
const ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..');
const DIST = resolve(ROOT, 'dist');
const TARGET = resolve(ROOT, 'android/app/src/main/assets/www');

if (!existsSync(DIST)) {
  console.error(`No dist/ - run "npm run build" first.`);
  process.exit(1);
}

const totalBytes = (dir) =>
  readdirSync(dir).reduce((sum, entry) => {
    const path = join(dir, entry);
    return sum + (statSync(path).isDirectory() ? totalBytes(path) : statSync(path).size);
  }, 0);

rmSync(TARGET, { recursive: true, force: true });
mkdirSync(TARGET, { recursive: true });
cpSync(DIST, TARGET, { recursive: true });

console.log(`assets/www <- dist  (${(totalBytes(TARGET) / 1024 / 1024).toFixed(2)} MB)`);
