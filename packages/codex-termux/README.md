# @bash0816/codex-termux

Termux 向け Codex package です。

## Manifest Snapshot

- Canonical package status: `published`
- Public distribution status: `published`
- Support status: `active`
- Latest audited version: `0.180.0`
- Tracked versions: `0.141.0`, `0.140.0`, `0.139.0`, `0.137.0`, `0.131.1`, `0.142.0`, `0.142.2`, `0.142.3`, `0.142.4`, `0.142.5`, `0.143.0`, `0.144.1`, `0.144.3`, `0.144.4`, `0.144.5`, `0.144.6`, `0.145.0`, `0.146.0`, `0.146.1`, `0.147.0`, `0.148.0`, `0.149.0`, `0.149.1`, `0.150.1`, `0.151.0`, `0.152.0`, `0.152.1`, `0.153.2`, `0.153.4`, `0.154.0`, `0.155.1`, `0.156.0`, `0.156.1`, `0.157.0`, `0.158.0`, `0.159.0`, `0.159.2`, `0.159.3`, `0.160.0`, `0.162.0`, `0.162.1`, `0.163.0`, `0.164.0`, `0.165.0`, `0.166.0`, `0.168.0`, `0.172.0`, `0.173.0`, `0.174.0`, `0.175.0`, `0.177.4`, `0.180.0`
- Update strategy: `npm_reinstall_audited_package`

## Scope

- `codex` / `codex-exec` launcher entrypoints
- `LD_LIBRARY_PATH` sanitization for Termux
- `CODEX_SELF_EXE` wiring
- `exec` routing for non-command arguments
- optional passthrough to locally staged Android artifacts

## Package Shape

- `bin/codex`
- `bin/codex-exec`
- `bin/codex-termux`
- `bin/codex.js`
- `bin/codex-exec.js`
- `lib/stage-android-runtime.sh`

## Resolution Order

The JS launcher first routes to the shell launcher in `bin/`, which then looks
for locally staged native artifacts under this package.
If they are not present, it can fall back to an installed upstream
`@openai/codex` package together with the Android platform package when present.

The shell launcher keeps the Termux library path clean by removing the default
Termux `lib` and `libexec` entries before prepending the package `bin/`
directory.

## Notes

- Install with `npm install -g @bash0816/codex-termux@latest`
- `codex update` is intercepted and rerouted to the same npm install command
- Update with `codex update`
- Roll back by installing an explicit published version
