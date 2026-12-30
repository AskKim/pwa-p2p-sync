# `@askkim/pwa-p2p-sync`

Zero-server WebRTC DataChannel and local LAN delta-exchange sync protocol, pairing tokens, and UI drawer/panel for React/TypeScript PWAs.

- **Version:** `0.1.0-alpha.1` (Alpha V1)
- **Module ID:** `p2p-sync`
- **Default status:** `hidden`
- **License:** `AGPL-3.0-or-later` (dual-licensed with `Apache-2.0`; see `NOTICE`)
- **Source files:** 5 files under `src/plugin/`

## Notes

- Wire framing already delegates to `@engine/primitives/genericSync` in `@askkim/offline-pwa-engine`.
- Parameterize the wire-kind strings (`pedigree-p2p-delta-v1`, `CP-LAN1:`) and operation validator when adopting in non-pedigree PWAs.
- Extracted as `defaultStatus: "hidden"` matching its current status in `A3-5`.

## Build & Verify

```bash
npm install
npm run verify
npm pack
```
