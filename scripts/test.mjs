import { build } from 'esbuild';
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

/** Bundles tests/*.test.ts with the esbuild that Vite already brings, then runs them with Node. */
const out = mkdtempSync(join(tmpdir(), 'calendar-tests-'));
const entryPoints = readdirSync('tests').filter((f) => f.endsWith('.test.ts')).map((f) => join('tests', f));
await build({ entryPoints, bundle: true, platform: 'node', format: 'esm', outdir: out, outExtension: { '.js': '.mjs' }, logLevel: 'warning' });
const run = spawnSync(process.execPath, ['--test', ...readdirSync(out).map((f) => join(out, f))], { stdio: 'inherit' });
rmSync(out, { recursive: true, force: true });
process.exit(run.status ?? 1);
