# unterbau

## 1.1.4

### Patch Changes

- [`abaf679`](https://github.com/haus23/tipprunde-legacy/commit/abaf6797b339e2a12f3a6d0f654a513f148ef964) - List tsx as a production dependency: it runs the server.

## 1.1.3

### Patch Changes

- [`2ab4c6a`](https://github.com/haus23/tipprunde-legacy/commit/2ab4c6ad7126cbd4f17dca273698eda4b7caed9d) - Run on the latest Node.js 26 LTS instead of 22: some firebase-admin dependencies need Node.js 24.12 or newer.

## 1.1.2

### Patch Changes

- [`35afaad`](https://github.com/haus23/tipprunde-legacy/commit/35afaad9986d9be24233891ad2b35ac9d3f63cec) - Also ignore device reports of Dataprovider and of Google tools that pose as Googlebot's Nexus 5X without naming themselves.

## 1.1.1

### Patch Changes

- [`ef0156c`](https://github.com/haus23/tipprunde-legacy/commit/ef0156c7d333bcad38699f2fe28ba1185935365c) - Do not store device reports of bots like Googlebot.

- [`d217266`](https://github.com/haus23/tipprunde-legacy/commit/d2172660b9d8202dacde68a05df6854bd908e39c) - Stop accepting device reports from Cloudflare Pages addresses; only runde.tips and localhost remain.

## 1.1.0

### Minor Changes

- [`311481e`](https://github.com/haus23/tipprunde-legacy/commit/311481ee4af30491d3b28cb1e8586f8769b306b3) - Record device metrics of the www app in Firestore.

### Patch Changes

- Updated dependencies [[`2af1675`](https://github.com/haus23/tipprunde-legacy/commit/2af167590da428bfbd8a1de1b9a4ec821d80920c)]:
  - @haus23/tipprunde-model@1.2.0

## 1.0.1

### Patch Changes

- [`e25e72e`](https://github.com/haus23/tipprunde-legacy/commit/e25e72eaf253b8d2fa9a65221a1ac04972b835d7) - Redact member notification email addresses from all public Unterbau API
  responses and document the empty public value in the shared model schema.
- Updated dependencies [[`e25e72e`](https://github.com/haus23/tipprunde-legacy/commit/e25e72eaf253b8d2fa9a65221a1ac04972b835d7)]:
  - @haus23/tipprunde-model@1.0.2

## 1.0.0

### Major Changes

- [`7a1e357`](https://github.com/haus23/tipprunde-legacy/commit/7a1e3578b1dfda4220acc89e919d69b7e2f22cbd) - Declare the validated read API, caching behavior, authorized invalidation, and
  public API documentation stable for the 1.0 release.

### Minor Changes

- [`cbd0457`](https://github.com/haus23/tipprunde-legacy/commit/cbd0457650c7a38a13dd5af47acd20d9ab4c3978) - Publish an OpenAPI 3.1 description of the read-only API and an interactive,
  branded Scalar API reference. Add documentation metadata to map-shaped API
  contracts.

### Patch Changes

- Updated dependencies [[`cbd0457`](https://github.com/haus23/tipprunde-legacy/commit/cbd0457650c7a38a13dd5af47acd20d9ab4c3978)]:
  - @haus23/tipprunde-model@1.0.1

## 0.24.3

### Patch Changes

- [`164fdd8`](https://github.com/haus23/tipprunde-legacy/commit/164fdd8c29deb59da935bc836d820c7c9f40fa74) - Authorize cache invalidation with Firebase ID tokens and an explicit server-side
  UID allowlist. Report cache failures as partial successes after persisted
  changes and still complete the form workflow.

- [`aa6a138`](https://github.com/haus23/tipprunde-legacy/commit/aa6a138fba827b210eac24ed531cace888e2b213) - Validate and normalize Firestore documents and composed championship responses
  with the shared Valibot schemas before caching or serving them.
- Updated dependencies [[`7eb7406`](https://github.com/haus23/tipprunde-legacy/commit/7eb74066a5be3ba88dd7fb5ee123d72fd6f5ddaa)]:
  - @haus23/tipprunde-model@1.0.0

## 0.24.2

### Patch Changes

- [`618028d`](https://github.com/haus23/tipprunde-legacy/commit/618028d304aa69970774fddb5f2873d03d84c669) - Use a Node-compatible internal import specifier for shared model modules.
- Updated dependencies [[`618028d`](https://github.com/haus23/tipprunde-legacy/commit/618028d304aa69970774fddb5f2873d03d84c669)]:
  - @haus23/tipprunde-model@0.22.4

## 0.24.1

### Patch Changes

- [`7ef44f1`](https://github.com/haus23/tipprunde-legacy/commit/7ef44f14ef12d0c9dd551998793a00b356da41c7) - Classify the remaining championship query responses as shared API contracts.

- [`fca49a7`](https://github.com/haus23/tipprunde-legacy/commit/fca49a7464b2a823b6bf1c8597e106a76d3faef1) - Represent championship players without ranking values until the first match is evaluated.

- [`d206a63`](https://github.com/haus23/tipprunde-legacy/commit/d206a63ce21d052dde1a05509c5ad3a593eadc21) - Classify the joined championship player response as a shared API contract.

- [`fdbf4c4`](https://github.com/haus23/tipprunde-legacy/commit/fdbf4c4662ecd7c791c2afa7fb2c7a4b5e2792e2) - Remove the obsolete fuzzy cache invalidation endpoint after migrating production to semantic targets.
- Updated dependencies [[`91337da`](https://github.com/haus23/tipprunde-legacy/commit/91337dabfdd97ea623c4a65248a3d0373a857f49), [`7ef44f1`](https://github.com/haus23/tipprunde-legacy/commit/7ef44f14ef12d0c9dd551998793a00b356da41c7), [`fca49a7`](https://github.com/haus23/tipprunde-legacy/commit/fca49a7464b2a823b6bf1c8597e106a76d3faef1), [`d206a63`](https://github.com/haus23/tipprunde-legacy/commit/d206a63ce21d052dde1a05509c5ad3a593eadc21)]:
  - @haus23/tipprunde-model@0.22.3

## 0.24.0

### Minor Changes

- [`55301ca`](https://github.com/haus23/tipprunde-legacy/commit/55301ca66febd6cba4261e633a0661d715ff6d59) - Add exact semantic cache invalidation targets alongside the legacy endpoint.

### Patch Changes

- [`8e5294f`](https://github.com/haus23/tipprunde-legacy/commit/8e5294fa51703dedd53adcd1724005f4ad79a183) - Use one canonical rule set model and migrate the extra questions rule reference to its plural field name.

- Update the shared domain model to 0.22.2.

## 0.23.1

### Patch Changes

- [`c70b63a`](https://github.com/haus23/tipprunde-legacy/commit/c70b63a40bca53e68fafc00171a81546e13929fd) - Use one canonical model for players participating in a championship.

- [`f5f0a5c`](https://github.com/haus23/tipprunde-legacy/commit/f5f0a5cc3fc186af8e3b11fbbf957bbc2d6a769f) - Use Member as the canonical model for the long-lived tip group membership records stored in the players collection.
- Updated dependency `@haus23/tipprunde-model` to 0.22.1.

## 0.23.0

### Minor Changes

- [`1b73fcc`](https://github.com/haus23/tipprunde-legacy/commit/1b73fccd00e4b21b0d1b657ccd2904a888acd8a5) - Add match nr to current-tips query.

### Patch Changes

- [`5bbd88e`](https://github.com/haus23/tipprunde-legacy/commit/5bbd88e6d882bab62b3c82b9b44dc3c61a8127d8) - Reduce Express fingerprinting and return controlled JSON responses for unknown routes and unexpected errors.
- Updated dependencies [[`1b73fcc`](https://github.com/haus23/tipprunde-legacy/commit/1b73fccd00e4b21b0d1b657ccd2904a888acd8a5)]:
  - @haus23/tipprunde-model@0.22.0

## 0.22.0

### Minor Changes

- [`093b5a0`](https://github.com/haus23/tipprunde-legacy/commit/093b5a02d0bcd48420a07c00ec92b809bd9db7af) - Upgrade to Firebase Admin v14.

- [`3740a86`](https://github.com/haus23/tipprunde-legacy/commit/3740a86b066b67404e0ecefcb76680cb94761c7e) - Update all deps to current versions. Take valibot from catalog now..

### Patch Changes

- [`8c1295d`](https://github.com/haus23/tipprunde-legacy/commit/8c1295d5de777492416165ac686fe4d76346cdaf) - Fix lint issues and format code.
- Updated dependencies [[`41527e8`](https://github.com/haus23/tipprunde-legacy/commit/41527e8d34def10ee3067b9772f33e5c0a48487a)]:
  - @haus23/tipprunde-model@0.21.10

## 0.21.31

### Patch Changes

- [`68f0db6`](https://github.com/haus23/tipprunde-legacy/commit/68f0db6ce5a19fab47330fccda14fc98ecf62341) - Remove unneeded .node-version file.

- [`9b02823`](https://github.com/haus23/tipprunde-legacy/commit/9b028239f27ff45fe6ae6009793301bd1b665959) - Use a shared TypeScript configuration for the non-DOM packages while keeping their ES2023 library settings.

- [`b0bafc5`](https://github.com/haus23/tipprunde-legacy/commit/b0bafc58335b49432911414f57ff83fee75cf14b) - Use TypeScript 7 from a shared workspace catalog across the apps and packages.

- [`756d18a`](https://github.com/haus23/tipprunde-legacy/commit/756d18abf765cef37d2fd36ad51774045f63be5c) - Update types and mark node explicit as types source.

- Updated dependencies :
  - @haus23/tipprunde-model@0.21.9

## 0.21.30

### Patch Changes

- [`71637ca`](https://github.com/haus23/tipprunde-legacy/commit/71637ca404d959dd6d91dce5c05d23d816765ba7) - Update Vitest to 5 and Supertest to 7.2.2 with matching type definitions for API tests.

## 0.21.29

### Patch Changes

- [`2ba73c0`](https://github.com/haus23/tipprunde-legacy/commit/2ba73c0173f46656eae290bc42656f3898952214) - Run Unterbau in a pnpm-based Docker image with a pnpm-managed Node.js runtime and exclude local configuration files from the build context.

## 0.21.28

### Patch Changes

- [`73e867a`](https://github.com/haus23/tipprunde-legacy/commit/73e867a55e4cc31fba7a10df24d51db6268a6386) - Load the internal model's TypeScript source directly with tsx, without a separate Docker build step.

- [`73e867a`](https://github.com/haus23/tipprunde-legacy/commit/73e867a55e4cc31fba7a10df24d51db6268a6386) - Update backend runtime dependencies.

## 0.21.27

### Patch Changes

- Updated dependencies
  - @haus23/tipprunde-model@0.21.6

## 0.21.26

### Patch Changes

- Updated dependencies [552cb48]
  - @haus23/tipprunde-model@0.21.5

## 0.21.25

### Patch Changes

- Updated dependencies [eda39d5]
- Updated dependencies [e8bc85f]
  - @haus23/tipprunde-model@0.21.4

## 0.21.24

### Patch Changes

- Updated dependencies [507f208]
  - @haus23/tipprunde-model@0.21.3

## 0.21.23

### Patch Changes

- Updated dependencies [229f188]
  - @haus23/tipprunde-model@0.21.2

## 0.21.22

### Patch Changes

- Updated dependencies [9eea11e]
  - @haus23/tipprunde-model@0.21.1

## 0.21.21

### Patch Changes

- Updated dependencies
  - @haus23/tipprunde-model@0.21.0

## 0.21.20

### Patch Changes

- Updated dependencies [b091860]
  - @haus23/tipprunde-model@0.19.7

## 0.21.19

### Patch Changes

- Updated dependencies [da151fe]
- Updated dependencies [c3342fb]
  - @haus23/tipprunde-model@0.19.6

## 0.21.18

### Patch Changes

- Updated dependencies [9faf8f4]
  - @haus23/tipprunde-model@0.19.5

## 0.21.17

### Patch Changes

- [01da854](https://github.com/haus23/tipprunde-legacy/commit/01da854): Update dev deps.
- [cffdea7](https://github.com/haus23/tipprunde-legacy/commit/cffdea7): Update valibot.
- [bd56044](https://github.com/haus23/tipprunde-legacy/commit/bd56044): Update firebase-admin.
- Updated dependencies [01da854]
- Updated dependencies [cffdea7]
  - @haus23/tipprunde-model@0.19.4

## 0.21.16

### Patch Changes

- [eab890b](https://github.com/haus23/tipprunde-legacy/commit/eab890b): Update dev deps and typings.
- [91a02a3](https://github.com/haus23/tipprunde-legacy/commit/91a02a3): Update unstorage.
- [dc53a9e](https://github.com/haus23/tipprunde-legacy/commit/dc53a9e): Upgrade typescript.
- [3d789e3](https://github.com/haus23/tipprunde-legacy/commit/3d789e3): Update valibot.
- Updated dependencies [eab890b]
- Updated dependencies [dc53a9e]
- Updated dependencies [3d789e3]
  - @haus23/tipprunde-model@0.19.3

## 0.21.15

### Patch Changes

- [cf75901](https://github.com/haus23/tipprunde-legacy/commit/cf75901): Update tsx.

## 0.21.14

### Patch Changes

- [12e4976](https://github.com/haus23/tipprunde-legacy/commit/12e4976): Update node typings
- [7c2f553](https://github.com/haus23/tipprunde-legacy/commit/7c2f553): Update valibot to rc
- [6279752](https://github.com/haus23/tipprunde-legacy/commit/6279752): Update vitest
- Updated dependencies [7c2f553]
- Updated dependencies [6279752]
  - @haus23/tipprunde-model@0.19.2

## 0.21.13

### Patch Changes

- [9b165fd](https://github.com/haus23/tipprunde-legacy/commit/9b165fd): Update node typings.
- [d73dc48](https://github.com/haus23/tipprunde-legacy/commit/d73dc48): Update firebase-admin.
- [1db1ed2](https://github.com/haus23/tipprunde-legacy/commit/1db1ed2): Update vite and vitest.
- [214dcaa](https://github.com/haus23/tipprunde-legacy/commit/214dcaa): Update valibot.
- Updated dependencies [1db1ed2]
- Updated dependencies [214dcaa]
  - @haus23/tipprunde-model@0.19.1

## 0.21.12

### Patch Changes

- Updated dependencies [8565032]
  - @haus23/tipprunde-model@0.19.0

## 0.21.11

### Patch Changes

- [b0f4f76](https://github.com/haus23/tipprunde-legacy/commit/b0f4f76): Update node typings.

## 0.21.10

### Patch Changes

- [9b903de](https://github.com/haus23/tipprunde-legacy/commit/9b903de): Patch update deps.
- Updated dependencies [9b903de]
  - @haus23/tipprunde-model@0.18.7

## 0.21.9

### Patch Changes

- [f9b9303](https://github.com/haus23/tipprunde-legacy/commit/f9b9303): Update valibot.
- Updated dependencies [f9b9303]
  - @haus23/tipprunde-model@0.18.6

## 0.21.8

### Patch Changes

- [5f4a2e7](https://github.com/haus23/tipprunde-legacy/commit/5f4a2e7): Switch to vite plugin. And remove update tool.
- Updated dependencies [5f4a2e7]
  - @haus23/tipprunde-model@0.18.5

## 0.21.7

### Patch Changes

- [161789d](https://github.com/haus23/tipprunde-legacy/commit/161789d): Update all minor and patch versions.
- Updated dependencies [161789d]
  - @haus23/tipprunde-model@0.18.4

## 0.21.6

### Patch Changes

- [3cab400](https://github.com/haus23/tipprunde-legacy/commit/3cab400): Update vite and vitest due security issue.
- Updated dependencies [3cab400]
  - @haus23/tipprunde-model@0.18.3

## 0.21.5

### Patch Changes

- [4a26325](https://github.com/haus23/tipprunde-legacy/commit/4a26325): Update tv and valibot.
- Updated dependencies [4a26325]
  - @haus23/tipprunde-model@0.18.2

## 0.21.4

### Patch Changes

- Updated dependencies [ae452be]
  - @haus23/tipprunde-model@0.18.1

## 0.21.3

### Patch Changes

- [5b4d14c](https://github.com/haus23/tipprunde-legacy/commit/5b4d14c): fix: Show last match.

## 0.21.2

### Patch Changes

- [a299d0f](https://github.com/haus23/tipprunde-legacy/commit/a299d0f): Add cors headers

## 0.21.1

### Patch Changes

- [55d95b6](https://github.com/haus23/tipprunde-legacy/commit/55d95b6): Remove docker compose file.
- [eab0d56](https://github.com/haus23/tipprunde-legacy/commit/eab0d56): Simplify docker file

## 0.21.0

### Minor Changes

- [690a310](https://github.com/haus23/tipprunde-legacy/commit/690a310): Add cache invalidation route.

## 0.20.0

### Minor Changes

- [82f8b3a](https://github.com/haus23/tipprunde-legacy/commit/82f8b3a): Rename app to unterbau.

## 0.19.0

### Minor Changes

- [000e60c](https://github.com/haus23/tipprunde-legacy/commit/000e60c): Implement match-tips query.
- [e27c67d](https://github.com/haus23/tipprunde-legacy/commit/e27c67d): Implement current-tips query.

## 0.18.0

### Minor Changes

- [c781ae0](https://github.com/haus23/tipprunde-legacy/commit/c781ae0): Add player-tips route.
- [8a71d63](https://github.com/haus23/tipprunde-legacy/commit/8a71d63): Add validation method for players.

### Patch Changes

- [4727a46](https://github.com/haus23/tipprunde-legacy/commit/4727a46): Add missing route.

## 0.17.0

### Minor Changes

- [f99129b](https://github.com/haus23/tipprunde-legacy/commit/f99129b): Add route for aggregated championship matches.
- [692186b](https://github.com/haus23/tipprunde-legacy/commit/692186b): Add queries for rounds and matches.

### Patch Changes

- [447f841](https://github.com/haus23/tipprunde-legacy/commit/447f841): Improve DX

## 0.16.3

### Patch Changes

- [3261864](https://github.com/haus23/tipprunde-legacy/commit/3261864): Adapt tsconfig changes.
- [7a53819](https://github.com/haus23/tipprunde-legacy/commit/7a53819): Update typescript.
  - @haus23/tipprunde-model@0.18.0

## 0.16.2

### Patch Changes

- [000a2c3](https://github.com/haus23/tipprunde-legacy/commit/000a2c3): Adapt small model change.
- Updated dependencies [43c2bda]
  - @haus23/tipprunde-model@0.18.0

## 0.16.1

### Patch Changes

- [8e87b04](https://github.com/haus23/tipprunde-legacy/commit/8e87b04): Adapt model changes.
- Updated dependencies [1eca211]
  - @haus23/tipprunde-model@0.17.0

## 0.16.0

### Minor Changes

- [c73b906](https://github.com/haus23/tipprunde-legacy/commit/c73b906): Refactor entities and some cleanup

### Patch Changes

- Updated dependencies [c73b906]
  - @haus23/tipprunde-model@0.16.0

## 0.15.1

### Patch Changes

- [b2aaea8](https://github.com/haus23/tipprunde-legacy/commit/b2aaea8): Switch to workspace model project.

## 0.15.0

### Minor Changes

- [cfd1027](https://github.com/haus23/tipprunde-legacy/commit/cfd1027): Configure workflow scripts.

### Patch Changes

- [6c2b467](https://github.com/haus23/tipprunde-legacy/commit/6c2b467): Switch to esbuild.
- [802bf5d](https://github.com/haus23/tipprunde-legacy/commit/802bf5d): Switch to Node LTS version.

## 0.14.2

### Patch Changes

- Integrate tipprunde-www into legacy monorepo.

## v0.14.1

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.14.0...v0.14.1)

### 🚀 Enhancements

- Add (by now) unimplemented (clear) cache route ([199e4f0](https://github.com/haus23/tipprunde-backend/commit/199e4f0))

### 🩹 Fixes

- Remove unused imports. ([c6fd1e6](https://github.com/haus23/tipprunde-backend/commit/c6fd1e6))

### 💅 Refactors

- Rethink caches. ([52722ba](https://github.com/haus23/tipprunde-backend/commit/52722ba))
- Make archive data cached forever. ([1c73412](https://github.com/haus23/tipprunde-backend/commit/1c73412))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.14.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.13.2...v0.14.0)

### 🚀 Enhancements

- Add remaining master queries. ([0308f71](https://github.com/haus23/tipprunde-backend/commit/0308f71))
- Add error handler and app error handling. ([7ccff8d](https://github.com/haus23/tipprunde-backend/commit/7ccff8d))
- Add validation method to extract valid championship from request. ([a85d6b7](https://github.com/haus23/tipprunde-backend/commit/a85d6b7))
- Implement route for querying championship players aka ranking. ([940ea1a](https://github.com/haus23/tipprunde-backend/commit/940ea1a))

### 🩹 Fixes

- Remove maxAge option. Uses default anyway. ([dd9f47a](https://github.com/haus23/tipprunde-backend/commit/dd9f47a))

### 💅 Refactors

- Flatten the folder structure. ([fb1282f](https://github.com/haus23/tipprunde-backend/commit/fb1282f))
- Make maxAge setable via function. ([bfa9866](https://github.com/haus23/tipprunde-backend/commit/bfa9866))

### 🏡 Chore

- Update license. ([ed5d33c](https://github.com/haus23/tipprunde-backend/commit/ed5d33c))
- Update env and use port from env. ([3707d19](https://github.com/haus23/tipprunde-backend/commit/3707d19))
- **dx:** Remove unused prettier config files. ([d16c12e](https://github.com/haus23/tipprunde-backend/commit/d16c12e))
- Remove remaining nitro traces. ([652778f](https://github.com/haus23/tipprunde-backend/commit/652778f))
- Remove already migrated routes. ([89e23d7](https://github.com/haus23/tipprunde-backend/commit/89e23d7))
- **dx:** Enable watching source in dev script. ([a83e35b](https://github.com/haus23/tipprunde-backend/commit/a83e35b))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.13.2

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.13.1...v0.13.2)

### 🚀 Enhancements

- Add accounts query. ([302b54b](https://github.com/haus23/tipprunde-backend/commit/302b54b))

### 💅 Refactors

- Update key and remove legacy query. ([d970ce8](https://github.com/haus23/tipprunde-backend/commit/d970ce8))

### 🏡 Chore

- **dx:** Add supertest typings. ([7fbdab3](https://github.com/haus23/tipprunde-backend/commit/7fbdab3))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.13.1

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.13.0...v0.13.1)

### 🚀 Enhancements

- Implement and test a cached function factory. ([9bd48d8](https://github.com/haus23/tipprunde-backend/commit/9bd48d8))
- Add first api route. Only mocked by now. ([e9dcac5](https://github.com/haus23/tipprunde-backend/commit/e9dcac5))
- Add firebase and refactor imports. ([a96c8d1](https://github.com/haus23/tipprunde-backend/commit/a96c8d1))

### 🏡 Chore

- **dx:** Switch to biome for formatting and linting. ([afdefce](https://github.com/haus23/tipprunde-backend/commit/afdefce))
- Update pnpm. ([22e36c1](https://github.com/haus23/tipprunde-backend/commit/22e36c1))
- **dx:** Switch to experimental ts support in node. ([6673cd0](https://github.com/haus23/tipprunde-backend/commit/6673cd0))
- Update typescript - now dev dep - and add tsconfig. ([5b52788](https://github.com/haus23/tipprunde-backend/commit/5b52788))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.13.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.12.1...v0.13.0)

### 💅 Refactors

- Fresh start. Migrating to Express. ([1b116f1](https://github.com/haus23/tipprunde-backend/commit/1b116f1))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.12.1

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.12.0...v0.12.1)

### 🚀 Enhancements

- Add cors support for invalidate-cache route. ([4f03119](https://github.com/haus23/tipprunde-backend/commit/4f03119))

### 🩹 Fixes

- Respond with 404 for unknown matches. ([00413f3](https://github.com/haus23/tipprunde-backend/commit/00413f3))

### 🏡 Chore

- **dx:** Update package manager pnpm ([40d9f11](https://github.com/haus23/tipprunde-backend/commit/40d9f11))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.12.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.11.1...v0.12.0)

### 🚀 Enhancements

- Add route for rules ([d3197f1](https://github.com/haus23/tipprunde-backend/commit/d3197f1))

### 🏡 Chore

- Update tipprunde-types. ([3a89bb6](https://github.com/haus23/tipprunde-backend/commit/3a89bb6))
- Update deps. ([1fe0980](https://github.com/haus23/tipprunde-backend/commit/1fe0980))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.11.1

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.11.0...v0.11.1)

### 🩹 Fixes

- Clear all standings caches - not only the first. ([6fc0b2c](https://github.com/haus23/tipprunde-backend/commit/6fc0b2c))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.11.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.10.1...v0.11.0)

### 🚀 Enhancements

- Implement cache invalidation route. ([fd10ab3](https://github.com/haus23/tipprunde-backend/commit/fd10ab3))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.10.1

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.10.0...v0.10.1)

### 🩹 Fixes

- Update lock file. ([db5a33f](https://github.com/haus23/tipprunde-backend/commit/db5a33f))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.10.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.9.5...v0.10.0)

### 🚀 Enhancements

- Add routes for teams and leagues. ([0941100](https://github.com/haus23/tipprunde-backend/commit/0941100))

### 🩹 Fixes

- Move typescript to prod deps. ([542819d](https://github.com/haus23/tipprunde-backend/commit/542819d))

### 🏡 Chore

- Update deps. ([e35f7c6](https://github.com/haus23/tipprunde-backend/commit/e35f7c6))
- **dx:** Adjust tsconfig. ([0fd05a6](https://github.com/haus23/tipprunde-backend/commit/0fd05a6))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.9.5

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.9.4...v0.9.5)

### 🩹 Fixes

- Throw errors to stop execution. And align errors. ([c68b59a](https://github.com/haus23/tipprunde-backend/commit/c68b59a))

### 🏡 Chore

- **dx:** Drop local changelogen installation. ([a1b3284](https://github.com/haus23/tipprunde-backend/commit/a1b3284))
- Update nitro. ([263169d](https://github.com/haus23/tipprunde-backend/commit/263169d))
- Upgrade typescript. ([3c7e931](https://github.com/haus23/tipprunde-backend/commit/3c7e931))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.9.4

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.9.3...v0.9.4)

### 🏡 Chore

- **cache:** Make cache age configurable. ([61ffc5b](https://github.com/haus23/tipprunde-backend/commit/61ffc5b))
- **cache:** Enable http caching for ten minutes. ([2a225f8](https://github.com/haus23/tipprunde-backend/commit/2a225f8))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.9.3

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.9.2...v0.9.3)

### 🩹 Fixes

- Add missing result (aligned with updated/fixed types). ([648f0a1](https://github.com/haus23/tipprunde-backend/commit/648f0a1))

### 🏡 Chore

- Update tipprunde types. ([bdcf698](https://github.com/haus23/tipprunde-backend/commit/bdcf698))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.9.2

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.9.1...v0.9.2)

### 💅 Refactors

- Align with current tips. ([ff80a68](https://github.com/haus23/tipprunde-backend/commit/ff80a68))

### 🏡 Chore

- Update tipprunde types. ([b7bf0f7](https://github.com/haus23/tipprunde-backend/commit/b7bf0f7))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.9.1

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.9.0...v0.9.1)

### 🩹 Fixes

- Do not cast undefined to number. ([bea10b6](https://github.com/haus23/tipprunde-backend/commit/bea10b6))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.9.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.8.0...v0.9.0)

### 🚀 Enhancements

- Add new query tips-by-match. ([37f45ef](https://github.com/haus23/tipprunde-backend/commit/37f45ef))

### 🩹 Fixes

- Allow only get requests. ([63f5961](https://github.com/haus23/tipprunde-backend/commit/63f5961))
- Better ordering, 1st played, 2nd date ([b9f9d61](https://github.com/haus23/tipprunde-backend/commit/b9f9d61))

### 💅 Refactors

- Align with upgraded tips. ([f48a162](https://github.com/haus23/tipprunde-backend/commit/f48a162))

### 🏡 Chore

- Upgrade tipprunde types. ([14572c9](https://github.com/haus23/tipprunde-backend/commit/14572c9))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.8.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.7.0...v0.8.0)

### 💅 Refactors

- Align with upgraded type. Rename route. ([ba3d67c](https://github.com/haus23/tipprunde-backend/commit/ba3d67c))

### 🏡 Chore

- Upgrade tipprunde types. ([7efe6f3](https://github.com/haus23/tipprunde-backend/commit/7efe6f3))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.7.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.6.0...v0.7.0)

### 🚀 Enhancements

- Query tips by player ([354ecca](https://github.com/haus23/tipprunde-backend/commit/354ecca))
- Add caching strategy with cached query functions. ([56ea764](https://github.com/haus23/tipprunde-backend/commit/56ea764))

### 🏡 Chore

- Ensure latest pnpm version. ([75f6a9a](https://github.com/haus23/tipprunde-backend/commit/75f6a9a))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.6.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.5.0...v0.6.0)

### 🚀 Enhancements

- Add query to get completed match data by championship. ([1097da4](https://github.com/haus23/tipprunde-backend/commit/1097da4))

### 🏡 Chore

- Update core libs. ([0ce491e](https://github.com/haus23/tipprunde-backend/commit/0ce491e))
- Upgrade tipprunde types. ([3ee43fc](https://github.com/haus23/tipprunde-backend/commit/3ee43fc))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.5.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.4.1...v0.5.0)

### 💅 Refactors

- Align with tipprunde types. now resolves #1 ([#1](https://github.com/haus23/tipprunde-backend/issues/1))

### 🏡 Chore

- Upgrade tipprunde types ([439e4e5](https://github.com/haus23/tipprunde-backend/commit/439e4e5))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.4.1

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.4.0...v0.4.1)

### 🩹 Fixes

- Key for the tips is the playerId ([b523e0e](https://github.com/haus23/tipprunde-backend/commit/b523e0e))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.4.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.3.0...v0.4.0)

### 💅 Refactors

- Aligned with changed model data. ([c123a7f](https://github.com/haus23/tipprunde-backend/commit/c123a7f))

### 🏡 Chore

- Upgrade tipprunde types ([bbc9c46](https://github.com/haus23/tipprunde-backend/commit/bbc9c46))
- Readding h3. autoimports not working else. ([b1df597](https://github.com/haus23/tipprunde-backend/commit/b1df597))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.3.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.2.1...v0.3.0)

### 🩹 Fixes

- Add cors headers again ([f47e704](https://github.com/haus23/tipprunde-backend/commit/f47e704))

### 💅 Refactors

- Drop all caching by now ([ee19ef8](https://github.com/haus23/tipprunde-backend/commit/ee19ef8))
- Change api version prefix to v1 ([e7a382b](https://github.com/haus23/tipprunde-backend/commit/e7a382b))
- Validate h3 event. no need to import. ([c90d947](https://github.com/haus23/tipprunde-backend/commit/c90d947))
- Use console to log ([520bc22](https://github.com/haus23/tipprunde-backend/commit/520bc22))
- Drop unused explicit deps ([5d8b9f9](https://github.com/haus23/tipprunde-backend/commit/5d8b9f9))
- Use type imports ([9876fc5](https://github.com/haus23/tipprunde-backend/commit/9876fc5))
- Add route level caching again. mainly for dev purposes. see #2 ([#2](https://github.com/haus23/tipprunde-backend/issues/2))

### 🏡 Chore

- Update deps incl nitro. recreate lockfile ([07c8f68](https://github.com/haus23/tipprunde-backend/commit/07c8f68))
- Add readme with deployment hints ([9bc649a](https://github.com/haus23/tipprunde-backend/commit/9bc649a))

### ❤️ Contributors

- Micha Buchholz <micha@haus23.net>

## v0.2.1

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.2.0...v0.2.1)

### 🚀 Enhancements

- Add teams with current-matches route ([9580632](https://github.com/haus23/tipprunde-backend/commit/9580632))

## v0.2.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.1.2...v0.2.0)

### 🚀 Enhancements

- Implement querying current matches with tips. ([fbcabc3](https://github.com/haus23/tipprunde-backend/commit/fbcabc3))

### 💅 Refactors

- Remove handler caching. the routes are cached as well. ([57cc833](https://github.com/haus23/tipprunde-backend/commit/57cc833))

### 🏡 Chore

- Update trivial deps changes ([701fb54](https://github.com/haus23/tipprunde-backend/commit/701fb54))
- Update tipprunde types ([7008b74](https://github.com/haus23/tipprunde-backend/commit/7008b74))
- Update tipprunde types ([cbc9ff0](https://github.com/haus23/tipprunde-backend/commit/cbc9ff0))

## v0.1.2

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.1.1...v0.1.2)

### 🚀 Enhancements

- Add firebase query logging ([c0c87a5](https://github.com/haus23/tipprunde-backend/commit/c0c87a5))

### 🩹 Fixes

- Cache players query as well ([140837c](https://github.com/haus23/tipprunde-backend/commit/140837c))

## v0.1.1

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.1.0...v0.1.1)

### 🚀 Enhancements

- Increase swr cache time to one hour ([3779154](https://github.com/haus23/tipprunde-backend/commit/3779154))

### 🩹 Fixes

- Update env var name ([bb7c0f8](https://github.com/haus23/tipprunde-backend/commit/bb7c0f8))

### 💅 Refactors

- Align config reading. ([e1cfe94](https://github.com/haus23/tipprunde-backend/commit/e1cfe94))
- Switch to default cachedHandler and cachedFunction helpers ([11de80a](https://github.com/haus23/tipprunde-backend/commit/11de80a))

### 🏡 Chore

- Update deps. ([c743923](https://github.com/haus23/tipprunde-backend/commit/c743923))

## v0.1.0

[compare changes](https://github.com/haus23/tipprunde-backend/compare/v0.0.0...v0.1.0)

### 🚀 Enhancements

- Add static homepage. remove initial route. ([67e8e89](https://github.com/haus23/tipprunde-backend/commit/67e8e89))
- Add first api route, v2 players route ([0f38836](https://github.com/haus23/tipprunde-backend/commit/0f38836))
- Cache event handler ([dcf8bef](https://github.com/haus23/tipprunde-backend/commit/dcf8bef))
- Add championships query and route ([f47928f](https://github.com/haus23/tipprunde-backend/commit/f47928f))
- Create chained storage driver - registered via plugin. ([88ccca5](https://github.com/haus23/tipprunde-backend/commit/88ccca5))
- Add utility to extract and validate championship from request ([bf1d22a](https://github.com/haus23/tipprunde-backend/commit/bf1d22a))
- Championship ranking route ([8d98d1a](https://github.com/haus23/tipprunde-backend/commit/8d98d1a))
- Add cors headers for api queries ([e392278](https://github.com/haus23/tipprunde-backend/commit/e392278))

### 🩹 Fixes

- Need to install h3 to make auto imports work. ([a127e7c](https://github.com/haus23/tipprunde-backend/commit/a127e7c))
- Add default values ([f571508](https://github.com/haus23/tipprunde-backend/commit/f571508))
- Proper typing for query fn args ([645b210](https://github.com/haus23/tipprunde-backend/commit/645b210))
- Parse instead of non-null assertion ([3ec1c46](https://github.com/haus23/tipprunde-backend/commit/3ec1c46))

### 💅 Refactors

- Configure caching. ([5169fe9](https://github.com/haus23/tipprunde-backend/commit/5169fe9))
- Create cache helper with sane defaults ([c3aedf3](https://github.com/haus23/tipprunde-backend/commit/c3aedf3))
- Create business logic query helper ([0aa68b6](https://github.com/haus23/tipprunde-backend/commit/0aa68b6))
- Limit http method to get ([59fc574](https://github.com/haus23/tipprunde-backend/commit/59fc574))

### 🏡 Chore

- Add changelog generator. ([a627cc3](https://github.com/haus23/tipprunde-backend/commit/a627cc3))
- Configure server address and port ([6bc4d9e](https://github.com/haus23/tipprunde-backend/commit/6bc4d9e))
- Configure formatting. ([a80a34c](https://github.com/haus23/tipprunde-backend/commit/a80a34c))
- Install and prepare firebase sdk usage. ([42c2301](https://github.com/haus23/tipprunde-backend/commit/42c2301))
- Add tipprunde types. need to overhaul ts config. ([0c7c2b5](https://github.com/haus23/tipprunde-backend/commit/0c7c2b5))
- Update deps ([fd762ea](https://github.com/haus23/tipprunde-backend/commit/fd762ea))
- Update tsconfig. ([cfe640e](https://github.com/haus23/tipprunde-backend/commit/cfe640e))
