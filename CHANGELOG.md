# Changelog

## 1.0.5 - 2026-12-18

- CI and release builds run on the Node.js 24.24.0 security release (Node.js 22 and 26 lanes moved to 22.24.0 and 26.15.1 where tested).
- `npm audit` of the development install reports 0 vulnerabilities.

## 1.0.4 - 2026-11-04

- Reject malformed and option-like Git revision arguments before spawning Git, while preserving the documented root sentinel.
- Disable external diff/text-conversion helpers while retaining compatibility with Git versions predating `--end-of-options`.
- Update the git-spawned-stream alias to the available 1.0.2 release.
- Use patched Node.js 22, 24, and 26 in CI and Node.js 24 for publication.

## 1.0.1 (2026-09-28)

- Replace `git-spawned-stream` with exact alias `npm:@stackline/git-spawned-stream@1.0.0`, preserving existing import names.

- Standardize package documentation, preserve the API reference and upstream attribution, and add Stackline community links.
- Add focused npm discovery keywords and consistent repository metadata.
- Keep the runtime API unchanged; maintenance dependency aliases are listed above.
- Correct the pinned artifact-upload action commit while preserving the publish.yml workflow and Prod environment.

## 1.0.0

- Replace pump-chain, split-transform-stream and direct through2 dependencies with Node Transform, StringDecoder and pipeline.
- Forward patch errors through the error event and destroy affected streams.
- Flush the final patch before end, handle raw-only output and preserve UTF-8 across chunks.
- Restore both published upstream test scenarios on node:test and add native-stream and real Git regressions.
