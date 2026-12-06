import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const studioDir = path.join(root, 'studio');
const studioDist = path.join(studioDir, 'dist');
const outDir = path.join(root, 'dist', 'studio');

const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: 'inherit', shell: true, env: { ...process.env, CI: '1' } });

if (!existsSync(studioDir)) {
  console.error('studio/ folder not found');
  process.exit(1);
}

console.log('Building Sanity Studio...');
if (!existsSync(path.join(studioDir, 'node_modules'))) {
  run('npm install --no-audit --no-fund', studioDir);
}

// Use local sanity binary to avoid npx fetching latest mismatched version.
run('npx --no-install sanity build dist --yes', studioDir);

rmSync(outDir, { recursive: true, force: true });
mkdirSync(path.dirname(outDir), { recursive: true });
cpSync(studioDist, outDir, { recursive: true });

console.log('Studio built into dist/studio');
