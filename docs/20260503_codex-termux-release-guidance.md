# 2026-05-03 Codex-Termux Release Guidance

## Status

- this repository is public
- the package is published
- public support is available
- package name: `@bash0816/codex-termux`
- latest audited version: `0.180.0`
- tracked versions: `0.141.0`, `0.140.0`, `0.139.0`, `0.137.0`, `0.131.1`, `0.142.0`, `0.142.2`, `0.142.3`, `0.142.4`, `0.142.5`, `0.143.0`, `0.144.1`, `0.144.3`, `0.144.4`, `0.144.5`, `0.144.6`, `0.145.0`, `0.146.0`, `0.146.1`, `0.147.0`, `0.148.0`, `0.149.0`, `0.149.1`, `0.150.1`, `0.151.0`, `0.152.0`, `0.152.1`, `0.153.2`, `0.153.4`, `0.154.0`, `0.155.1`, `0.156.0`, `0.156.1`, `0.157.0`, `0.158.0`, `0.159.0`, `0.159.2`, `0.159.3`, `0.160.0`, `0.162.0`, `0.162.1`, `0.163.0`, `0.164.0`, `0.165.0`, `0.166.0`, `0.168.0`, `0.172.0`, `0.173.0`, `0.174.0`, `0.175.0`, `0.177.4`, `0.180.0`

## Current Scope

- package skeleton is in `packages/codex-termux`
- CI currently covers:
  - syntax check
  - manifest / README drift check
  - `npm pack --dry-run`
- publish and registry verification have completed

## Install

```sh
npm install -g @bash0816/codex-termux@latest
codex --version
codex login status
```

## Update

```sh
codex update
```

Do not install the upstream `@openai/codex` package directly on Termux.

## Rollback

```sh
npm install -g @bash0816/codex-termux@0.177.4
```

## Source Of Truth

- `config/codex-termux-release-manifest.json`
