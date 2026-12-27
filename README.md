# Codex-Termux

Codex wrapper package for Termux.

Termux 向け Codex wrapper package です。

## Status / 状態

Public package release is live.

現在は public package を公開中です。

This repository is public, and the package is published.

このリポジトリは public で、package も公開済みです。

Public support is available for the published package.

公開 package をサポートします。

## Known Issue / 既知の問題

**0.166.0: sign-in fails with `lock() not supported` / 0.166.0 でログインが `lock() not supported` で失敗します**

In version 0.166.0, `codex login` can fail with `persist_failed` / `lock() not supported`, and an existing sign-in can later fail to refresh with `refresh token was already used`.

0.166.0 では、`codex login` が `persist_failed` / `lock() not supported` で失敗することがあります。ログイン済みの場合も、後でトークン更新が `refresh token was already used` で失敗することがあります。

Workaround: install 0.165.0 and sign in again. A fixed version is being prepared.

回避策: 0.165.0 に戻して、もう一度ログインしてください。修正版は準備中です。

```sh
npm install -g @bash0816/codex-termux@0.165.0
codex login --device-auth
```

## Manifest Snapshot / manifest スナップショット

- Repository visibility: `public`
- Canonical package name: `@bash0816/codex-termux`
- Canonical package status: `published`
- Public distribution status: `published`
- Support status: `active`
- Latest audited version: `0.180.0`
- Tracked versions: `0.141.0`, `0.140.0`, `0.139.0`, `0.137.0`, `0.131.1`, `0.142.0`, `0.142.2`, `0.142.3`, `0.142.4`, `0.142.5`, `0.143.0`, `0.144.1`, `0.144.3`, `0.144.4`, `0.144.5`, `0.144.6`, `0.145.0`, `0.146.0`, `0.146.1`, `0.147.0`, `0.148.0`, `0.149.0`, `0.149.1`, `0.150.1`, `0.151.0`, `0.152.0`, `0.152.1`, `0.153.2`, `0.153.4`, `0.154.0`, `0.155.1`, `0.156.0`, `0.156.1`, `0.157.0`, `0.158.0`, `0.159.0`, `0.159.2`, `0.159.3`, `0.160.0`, `0.162.0`, `0.162.1`, `0.163.0`, `0.164.0`, `0.165.0`, `0.166.0`, `0.168.0`, `0.172.0`, `0.173.0`, `0.174.0`, `0.175.0`, `0.177.4`, `0.180.0`

## Install / インストール

```sh
npm install -g @bash0816/codex-termux@latest
codex --version
codex login status
```

## Update / 更新

```sh
codex update
```

## Rollback / ロールバック

```sh
npm install -g @bash0816/codex-termux@0.177.4
```

Package files:

package files:

```text
packages/codex-termux
```

## Source Of Truth / 正本

- release manifest:
  - `config/codex-termux-release-manifest.json`
- release guidance:
  - `docs/20260503_codex-termux-release-guidance.md`
