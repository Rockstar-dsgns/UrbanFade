#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { promises as fs } from 'node:fs';
import { createWriteStream } from 'node:fs';
import path from 'node:path';
import archiver from 'archiver';

const root = process.cwd();
const themeDir = path.join(root, 'wp-theme', 'lovable-theme');
const assetsDir = path.join(themeDir, 'assets');
const reactSrcDir = path.join(themeDir, 'react-src');

async function ensureDirs() {
  await fs.mkdir(assetsDir, { recursive: true });
  await fs.mkdir(reactSrcDir, { recursive: true });
}

async function cleanDir(dir) {
  try { await fs.rm(dir, { recursive: true, force: true }); } catch {}
  await fs.mkdir(dir, { recursive: true });
}

async function cp(src, dest) {
  await fs.cp(src, dest, {
    recursive: true,
    force: true,
    filter: (srcPath) => !/node_modules|dist|\.git|wp-theme/.test(srcPath),
  });
}

async function copyReactSource() {
  const toCopy = [
    'src',
    'index.html',
    'vite.config.ts',
    'tailwind.config.ts',
    'postcss.config.js',
    'tsconfig.json',
    'tsconfig.app.json',
    'tsconfig.node.json',
    'eslint.config.js',
    'README.md',
    'package.json',
  ];
  for (const rel of toCopy) {
    const from = path.join(root, rel);
    try { await cp(from, path.join(reactSrcDir, rel)); } catch {}
  }
}

function runViteBuild() {
  console.log('Building React app into theme assets...');
  const cmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const res = spawnSync(cmd, ['vite', 'build', '--outDir', path.relative(root, assetsDir), '--emptyOutDir'], { stdio: 'inherit' });
  if (res.status !== 0) {
    console.error('\nVite build failed.');
    process.exit(res.status ?? 1);
  }
}

async function zipTheme() {
  const zipPath = path.join(root, 'wp-theme', 'lovable-theme.zip');
  const output = createWriteStream(zipPath);
  const archive = archiver('zip', { zlib: { level: 9 } });
  archive.pipe(output);
  archive.directory(themeDir, 'lovable-theme');
  await archive.finalize();
  console.log('Created zip:', zipPath);
}

(async () => {
  await ensureDirs();
  await cleanDir(assetsDir);
  await cleanDir(reactSrcDir);
  await copyReactSource();
  runViteBuild();
  await zipTheme();
  console.log('\nAll done! Upload wp-theme/lovable-theme.zip to WordPress.');
})().catch((e) => { console.error(e); process.exit(1); });
