# SayType
Local dictation for Apple Silicon Macs. Website: https://saytype.vkrbt.me.

## Website
Dependency-free responsive landing page, deployed to Vercel. Run `npm run dev`, `npm test`, `npm run check`.
The interactive dictation demonstration uses sample text and never requests microphone access.

## Downloads
`/download` redirects to the newest published ARM64 DMG in GitHub Releases, including prereleases. `/api/release` provides version metadata. Drafts and releases without a DMG are ignored. Results are cached for 60 seconds. `release.json` can hold a verified fallback for GitHub outages.

## Release procedure
Build and test SayType locally, increment its packaging/version.json, generate the self-contained DMG, and publish the versioned DMG plus SHA-256 checksum in this repository's Releases. Never overwrite a published version. The website updates its download automatically. App source, private recordings, and research are not part of this repository.

Current beta is ad-hoc signed and not Apple-notarized. Apple Silicon and macOS 15+ are required. Switching languages mid-phrase remains an accuracy limitation.

## Deployment
Vercel project `saytype`, output directory `public`, Node.js 22. API handlers are in `api/`. Connect this repository's main branch for subsequent automatic website deployments.
DNS: Namecheap CNAME host `saytype` → `e9befb2468ff12fa.vercel-dns-017.com`.
