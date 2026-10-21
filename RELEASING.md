# Releasing

The package has not been published yet. `scrapercompany` was unclaimed on npm when this repository was created; re-check before the first release.

## Before the first release

| Item | Why |
|---|---|
| An npm account (or npm organization `scrapercompany`) with 2FA (https://www.npmjs.com/signup) | Owns the `scrapercompany` package |
| `npm login`, or a granular access token with publish rights for CI | `npm publish` |
| This repository public | The package metadata links here, and npm provenance (`--provenance`) requires a public repository. |

Keep tokens out of the repository, shell history and CI logs.

## Every release

```bash
# 1. Name still free? (first release only)
npm view scrapercompany name 2>&1 | grep -q E404 && echo "npm: free" || echo "npm: TAKEN"

# 2. Refresh from the live spec and regenerate, then review the diff
python tools/fetch_spec.py && python tools/generate.py && git diff --stat

# 3. Bump the version in typescript/package.json and typescript/src/version.ts (tests enforce they match)
#    and date the entry in typescript/CHANGELOG.md

# 4. Everything green?
python tools/generate.py --check
(cd typescript && npm ci && npm run check)
tools/smoke/run.sh
python tools/check_links.py

# 5. Inspect and publish
cd typescript
npm pack --dry-run           # expect dist/index.{js,cjs,d.ts,d.cts}, README, LICENSE, CHANGELOG, package.json
npm publish --access public  # prompts for the 2FA one-time password
git tag vX.Y.Z && git push --tags
```
