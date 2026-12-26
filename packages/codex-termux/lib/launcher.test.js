import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { resolveBinary, buildExecArgs, isElfFile } from './launcher.js';

const createdDirs = [];

after(() => {
  for (const dir of createdDirs) {
    rmSync(dir, { recursive: true, force: true });
  }
});

const ELF_BYTES = Buffer.concat([Buffer.from([0x7f, 0x45, 0x4c, 0x46]), Buffer.alloc(64)]);
const TEXT_BYTES = Buffer.from('#!/usr/bin/env sh\nexit 0\n');

function makePkg(files) {
  const root = mkdtempSync(join(tmpdir(), 'launcher-test-'));
  createdDirs.push(root);
  mkdirSync(join(root, 'bin'), { recursive: true });
  for (const [name, content] of Object.entries(files)) {
    writeFileSync(join(root, 'bin', name), content);
  }
  return root;
}

const noUpstream = () => null;

test('codex-exec resolves to codex.bin ELF and ignores sh wrappers', () => {
  const pkgDir = makePkg({
    'codex': TEXT_BYTES,
    'codex-exec': TEXT_BYTES,
    'codex.bin': ELF_BYTES
  });

  const result = resolveBinary({ packageDir: pkgDir, entryName: 'codex-exec', readPackageRoot: noUpstream });

  assert.equal(result.binaryPath, join(pkgDir, 'bin', 'codex.bin'));
  assert.equal(result.execFallback, join(pkgDir, 'bin', 'codex.bin'));
});

test('codex-exec falls back to codex.bin and buildExecArgs prepends exec', () => {
  const pkgDir = makePkg({
    'codex': TEXT_BYTES,
    'codex-exec': TEXT_BYTES,
    'codex.bin': ELF_BYTES
  });

  const { binaryPath } = resolveBinary({ packageDir: pkgDir, entryName: 'codex-exec', readPackageRoot: noUpstream });

  assert.equal(binaryPath, join(pkgDir, 'bin', 'codex.bin'));
  assert.deepEqual(buildExecArgs(binaryPath, ['a', 'b']), ['exec', 'a', 'b']);
  assert.deepEqual(buildExecArgs(binaryPath, []), ['exec']);
});

test('codex-exec prefers a dedicated codex-exec.bin when present', () => {
  const pkgDir = makePkg({
    'codex-exec.bin': ELF_BYTES,
    'codex.bin': ELF_BYTES
  });

  const result = resolveBinary({ packageDir: pkgDir, entryName: 'codex-exec', readPackageRoot: noUpstream });

  assert.equal(result.binaryPath, join(pkgDir, 'bin', 'codex-exec.bin'));
  assert.equal(result.execFallback, join(pkgDir, 'bin', 'codex.bin'));
  assert.deepEqual(buildExecArgs(result.binaryPath, ['--json']), ['--json']);
});

test('wrappers only yields no binary', () => {
  const pkgDir = makePkg({
    'codex': TEXT_BYTES,
    'codex-exec': TEXT_BYTES
  });

  const result = resolveBinary({ packageDir: pkgDir, entryName: 'codex-exec', readPackageRoot: noUpstream });
  assert.equal(result.binaryPath, null);
  assert.equal(result.execFallback, null);

  const codexResult = resolveBinary({ packageDir: pkgDir, entryName: 'codex', readPackageRoot: noUpstream });
  assert.equal(codexResult.binaryPath, null);
  assert.equal(codexResult.execFallback, null);
});

test('entryName codex picks codex.bin and falls back to codex-exec.bin', () => {
  const pkgDir = makePkg({
    'codex.bin': ELF_BYTES,
    'codex-exec.bin': ELF_BYTES
  });

  const result = resolveBinary({ packageDir: pkgDir, entryName: 'codex', readPackageRoot: noUpstream });

  assert.equal(result.binaryPath, join(pkgDir, 'bin', 'codex.bin'));
  assert.equal(result.execFallback, join(pkgDir, 'bin', 'codex-exec.bin'));
});

test('platform package root is searched via readPackageRoot stub', () => {
  const pkgDir = makePkg({});
  const platformRoot = mkdtempSync(join(tmpdir(), 'launcher-platform-'));
  createdDirs.push(platformRoot);
  mkdirSync(join(platformRoot, 'bin'), { recursive: true });
  writeFileSync(join(platformRoot, 'bin', 'codex.bin'), ELF_BYTES);

  const readPackageRoot = (request) =>
    request === '@openai/codex-linux-arm64/package.json' ? platformRoot : null;

  const result = resolveBinary({ packageDir: pkgDir, entryName: 'codex', readPackageRoot });

  assert.equal(result.binaryPath, join(platformRoot, 'bin', 'codex.bin'));
});

test('entryName codex resolves an extensionless ELF in the direct platform package', () => {
  const pkgDir = makePkg({});
  const platformRoot = makePkg({ 'codex': ELF_BYTES });

  const readPackageRoot = (request) =>
    request === '@openai/codex-linux-arm64/package.json' ? platformRoot : null;

  const result = resolveBinary({ packageDir: pkgDir, entryName: 'codex', readPackageRoot });

  assert.equal(result.binaryPath, join(platformRoot, 'bin', 'codex'));
});

test('entryName codex resolves an extensionless ELF in a nested platform package of @openai/codex', () => {
  const pkgDir = makePkg({});
  const upRoot = mkdtempSync(join(tmpdir(), 'launcher-upstream-'));
  createdDirs.push(upRoot);
  const nestedBin = join(upRoot, 'node_modules', '@openai', 'codex-linux-arm64', 'bin');
  mkdirSync(nestedBin, { recursive: true });
  writeFileSync(join(nestedBin, 'codex'), ELF_BYTES);

  const readPackageRoot = (request) =>
    request === '@openai/codex/package.json' ? upRoot : null;

  const result = resolveBinary({ packageDir: pkgDir, entryName: 'codex', readPackageRoot });

  assert.equal(result.binaryPath, join(nestedBin, 'codex'));
});

test('a text wrapper in a platform package is ignored', () => {
  const pkgDir = makePkg({});
  const platformRoot = makePkg({ 'codex': TEXT_BYTES });

  const readPackageRoot = (request) =>
    request === '@openai/codex-linux-arm64/package.json' ? platformRoot : null;

  const result = resolveBinary({ packageDir: pkgDir, entryName: 'codex', readPackageRoot });

  assert.equal(result.binaryPath, null);
});

test('isElfFile detects ELF magic and rejects other files', () => {
  const pkgDir = makePkg({
    'elf.bin': ELF_BYTES,
    'text.sh': TEXT_BYTES,
    'short.bin': Buffer.from([0x7f, 0x45])
  });

  assert.equal(isElfFile(join(pkgDir, 'bin', 'elf.bin')), true);
  assert.equal(isElfFile(join(pkgDir, 'bin', 'text.sh')), false);
  assert.equal(isElfFile(join(pkgDir, 'bin', 'short.bin')), false);
  assert.equal(isElfFile(join(pkgDir, 'bin', 'missing.bin')), false);
});
