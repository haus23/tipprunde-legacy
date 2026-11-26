# hinterhof

## 1.2.2

### Patch Changes

- [`d06025d`](https://github.com/haus23/tipprunde-legacy/commit/d06025ddc780dff666e36ec3b106207bfb7e9392) - Group window and screen widths along the layout steps of the new app: 340, 360, 390, 430, 480, 768, 1024, 1280, 1360 and 1536 px. Phones count up to 480 px (xs) instead of 640 px.

## 1.2.1

### Patch Changes

- [`c43d2db`](https://github.com/haus23/tipprunde-legacy/commit/c43d2dbc78f8b58f9528dc10599315ba9c4f09dd) - Move the button for pasting tips into the sticky toolbar, next to the player selection.

## 1.2.0

### Minor Changes

- [`1718ac4`](https://github.com/haus23/tipprunde-legacy/commit/1718ac44fe1befd89f5d2dff50887019cd0b8cd4) - Show phone widths in detail: exact portrait widths and finer width steps below 640 px. The preview origin filter is gone.

## 1.1.0

### Minor Changes

- [`1969e80`](https://github.com/haus23/tipprunde-legacy/commit/1969e801ba103618ae1694f10aa32be102b54eb6) - Add an analytics page with the device metrics of the www app.

### Patch Changes

- Updated dependencies [[`2af1675`](https://github.com/haus23/tipprunde-legacy/commit/2af167590da428bfbd8a1de1b9a4ec821d80920c)]:
  - @haus23/tipprunde-model@1.2.0

## 1.0.0

### Major Changes

- The legacy release of the @haus23/tipprunde-hinterhof app.

### Minor Changes

- [`24fdee5`](https://github.com/haus23/tipprunde-legacy/commit/24fdee53529d6605dbeb2e14e3524651b95d25f3) - Create missing teams and leagues right from the match dialog: a plus button next to the team and league fields opens the team or league dialog on top, and the new entry is selected in that field.

### Patch Changes

- [`5e72f59`](https://github.com/haus23/tipprunde-legacy/commit/5e72f59b26793d53876ed171894e914f367fd8ff) - Fix endless Firestore requests after a failed load (e.g. switching the championship while offline): the failure is kept and shown on the error page until a reload.

## 0.10.1

### Patch Changes

- [`5a8c4e1`](https://github.com/haus23/tipprunde-legacy/commit/5a8c4e120e9cdce4fafe56b5a0b22af9ed3aa208) - Show the championship name with its id, number and rule set at the top of the championship page, and explain each state switch.

- [`d7892c8`](https://github.com/haus23/tipprunde-legacy/commit/d7892c86e2f62e68e0dd401041d84aaa3d02d355) - List the players of a championship in a data card and add players with a searchable dialog that stays open for the next one, instead of the two long player columns.

- [`02cd732`](https://github.com/haus23/tipprunde-legacy/commit/02cd732d0e8c8e249a15a7f7b06d7efb71bb6ba3) - Show "Noch keine Spiele in dieser Runde." in the matches, tips and results tables of a round without matches instead of an empty table.

- [`9c5dbf8`](https://github.com/haus23/tipprunde-legacy/commit/9c5dbf86988e543c0b07810e242e8849d03d1d3b) - Move the login, the error page and the toggle switch to the semantic colors; the error page uses the card and button components.

- [`6e337f4`](https://github.com/haus23/tipprunde-legacy/commit/6e337f4b53b4b7aec435a18994d3cc4bc37f098c) - Show the loading of a championship as a card with a spinner instead of plain text.

- [`bd09ae3`](https://github.com/haus23/tipprunde-legacy/commit/bd09ae34b7199ab4d0dd86b2c3ae5151a487ae47) - Show the profile in one card with the title in its header, like the other pages.

- [`46ade0f`](https://github.com/haus23/tipprunde-legacy/commit/46ade0f5916c74db6b976b19b254b2c08ae6c501) - Style the toasts with the theme tokens, and keep error toasts a little longer on screen.

## 0.10.0

### Minor Changes

- [`8083fb0`](https://github.com/haus23/tipprunde-legacy/commit/8083fb04190cab2c835f14a7c584348e836f4dc9) - Keep the championship in the URL (`/hr2526/tipps`), so any championship can be opened, reloaded and linked. The start page continues with the last visited championship, else the latest one.

- [`41fb58b`](https://github.com/haus23/tipprunde-legacy/commit/41fb58b9233f37892b3541d1b971d01cfe52ed55) - Drop the dashboard: the championship page is now the start page of a championship at `/hr2526` (instead of `/hr2526/turnier`), and "Turnier" replaces "Dashboard" in the navigation.

- [`adfa5d9`](https://github.com/haus23/tipprunde-legacy/commit/adfa5d952fc6d573458be89a79cdd86de6ede526) - Switch the championship from the navigation. The switcher searches by name or id and marks the running and the unpublished championship; it stays on the same page, or falls back to the dashboard if the other championship has no data for it yet. Opening such a page directly falls back the same way.

### Patch Changes

- [`d1f91e3`](https://github.com/haus23/tipprunde-legacy/commit/d1f91e3364814fc74af94a2ea53312e2966f8d51) - List the championships under Stammdaten → Turniere and create new ones there in a dialog. The dashboard teaser and the separate page for new championships are gone; without any championship the app starts on the championships page.

- [`d998f2d`](https://github.com/haus23/tipprunde-legacy/commit/d998f2dc545768b923ab67166522e72c1d172613) - Give the mobile app bar a bottom border, a smaller menu button with room for its focus ring, and the context of the page: the championship, "Stammdaten" or "Hinterhof". The championship heading above its pages is gone; the switcher shows the championship on desktop.

- [`92516ed`](https://github.com/haus23/tipprunde-legacy/commit/92516eda883fb44741df5070c9ce9c0001ec1205) - Show unknown pages and championships as "Nicht gefunden" inside the app layout, with a link to the current championship, instead of a bare error page.

- [`8356b79`](https://github.com/haus23/tipprunde-legacy/commit/8356b79514682fd6936d0daf612989e27e66e758) - List the rounds on the championship page, with their double points marker, number of matches and a link to their matches, and create new rounds there in a dialog. The separate page for new rounds and its dashboard teaser are gone.

- [`c6e2a8e`](https://github.com/haus23/tipprunde-legacy/commit/c6e2a8e1d535c526e812103a82f94e45f74e0e25) - Restyle the navigation with the sidebar tokens: one look for active, hover and focused entries, icons for the master data, and a profile entry with a separate sign out button ("Abmelden").

- [`e9a5660`](https://github.com/haus23/tipprunde-legacy/commit/e9a5660e76f6e428ff50ebdd222124b3b1c63d20) - Fix switching the championship on the matches, tips, results and extra points pages: pages start fresh for the new championship instead of crashing when it has fewer matches, players or no rounds.

## 0.9.4

### Patch Changes

- [`880dd90`](https://github.com/haus23/tipprunde-legacy/commit/880dd90b514ef5374bc7dd240dd09c7c58a5cbe7) - Disable the save button of tips, results and extra points while nothing has changed or a save is running.

- [`05ba570`](https://github.com/haus23/tipprunde-legacy/commit/05ba5700dd2117dec91781ecdbd9857335a6c826) - Create and edit leagues in a dialog. The leagues list uses the data card with a sticky header and the semantic colors.

- [`9141eab`](https://github.com/haus23/tipprunde-legacy/commit/9141eab3675a01a2a1574ce280a184b4050ba77c) - Create and edit players in a dialog. The players list uses the data card with a sticky header and the semantic colors.

- [`1de4dfe`](https://github.com/haus23/tipprunde-legacy/commit/1de4dfe97859c1b71bb9f35910e4d63a5ece7f7e) - Changing the round discards unsaved tips and results, like changing the player already did for tips. Saving only writes the visible round.

- [`56962e0`](https://github.com/haus23/tipprunde-legacy/commit/56962e0a87f0e1cc5e8b3064b47dba31e2bd4625) - Accept `, ; . - _` as separators in tips and results, typed or pasted, and turn them into `:` when leaving the field.

- [`95fbcef`](https://github.com/haus23/tipprunde-legacy/commit/95fbcef3f9fe25235d442a36c493666406fff68a) - Create and edit rule sets in a dialog. The rule sets list uses the data card with a sticky header and the semantic colors, and its second column is labeled "Beschreibung" as it shows the description. Long dialogs scroll inside while title and buttons stay visible.

- [`c518782`](https://github.com/haus23/tipprunde-legacy/commit/c518782a840f5673115fb7ff0d63249f23247ba5) - Create and edit teams in a dialog. The teams list uses the data card with a sticky header and the semantic colors.

## 0.9.3

### Patch Changes

- [`bfdd45f`](https://github.com/haus23/tipprunde-legacy/commit/bfdd45f3e696e8e36b7d22f707c45d21158df6cd) - Create and edit matches in a modal dialog instead of the inline form. When creating, the dialog stays open for the next match with its number and the date of the previous one.

- [`3e57a76`](https://github.com/haus23/tipprunde-legacy/commit/3e57a763e3dc4e557b19dfe72e847efb996b89e5) - Show the matches in one card whose header with the new match button and round navigator stays visible while scrolling. The tables of matches, tips and results share the horizontal padding of the card header.

- [`e3b34c4`](https://github.com/haus23/tipprunde-legacy/commit/e3b34c45e06bf9a264154ffd4b774e5cfdc7d0d3) - Show the results in one card whose header with save button and round navigator stays visible while scrolling.

- [`90ac775`](https://github.com/haus23/tipprunde-legacy/commit/90ac7759fb26a99a1a4c2671b03f20d75582269a) - Replace the round tabs in matches, tips and results with a navigator for the previous and next round. The selected round is kept in the URL (`?runde=5`), so it survives reloads and carries over between these pages.

- [`f031063`](https://github.com/haus23/tipprunde-legacy/commit/f031063d03769a4fb7ac33bc09412624e98ec747) - Keep the header with title and save button of the extra points table visible while scrolling.

- [`7e25511`](https://github.com/haus23/tipprunde-legacy/commit/7e255118140472a2bac19b830d9ea92fad8cb07b) - Show the tips in one card whose header with save button, round navigator and player selection stays visible while scrolling.

## 0.9.2

### Patch Changes

- [`822ab0c`](https://github.com/haus23/tipprunde-legacy/commit/822ab0c21ca8350c0d475a068cb1bb6807cc64be) - Show invalid tips and results as a compact marker next to the field with the message in a tooltip, so the error no longer breaks the narrow table fields.

- [`bc54e1f`](https://github.com/haus23/tipprunde-legacy/commit/bc54e1f7165550f1de748f132c42b126b2efbb37) - The form for new championships reports its errors in German and always saves the number as a number.

- [`6c38b7c`](https://github.com/haus23/tipprunde-legacy/commit/6c38b7cdf9197b98a4de2da361ff05b37c94d9ad) - Keep missing extra points empty instead of writing 0 for every player. An empty field removes the extra points of a player, and only whole numbers from 0 are accepted.

- [`ca1e40c`](https://github.com/haus23/tipprunde-legacy/commit/ca1e40c4b920b7b0bd1f68fb1a349f6cb9b97a67) - Upgrade the Firebase web SDK to version 13.

- [`cc702b7`](https://github.com/haus23/tipprunde-legacy/commit/cc702b74f519bc50e307e9b38721c9293b0645bb) - The league form reports empty fields and invalid ids in German instead of the generic English validation messages.

- [`73c3e13`](https://github.com/haus23/tipprunde-legacy/commit/73c3e1377bb187108cd2028b37cc94e061377719) - Show invalid match results with a German message and ignore surrounding whitespace in results.

- [`e521254`](https://github.com/haus23/tipprunde-legacy/commit/e5212548fd9f2eefcc1f9027f20e53874f3b8565) - Suggest the date of the preceding match instead of the latest match date when editing a match without date.

- [`96319bd`](https://github.com/haus23/tipprunde-legacy/commit/96319bd85db3bfad257778f76168b461aab0c20d) - Fill pasted tips from the focused tip field on instead of always from the first match of the round.

- [`7ee0eb1`](https://github.com/haus23/tipprunde-legacy/commit/7ee0eb1892f86f87c6000453b9d5ef6b0d2f8541) - The player form only accepts lowercase letters, digits and hyphens as id, like the league form.

- [`fc26020`](https://github.com/haus23/tipprunde-legacy/commit/fc26020966c9e32abb7a12abbfe94ae424bc2fb4) - The rules form only accepts lowercase letters, digits and hyphens as id, and editing a rule set further down the list scrolls the form into view.

- [`df16da8`](https://github.com/haus23/tipprunde-legacy/commit/df16da831e63f00f03a81478507d942f80d61de9) - Editing a league or player further down the list scrolls the form into view, even when the form is already open.

- [`a3706f5`](https://github.com/haus23/tipprunde-legacy/commit/a3706f577805123df976752d1d6e527fc2479b3e) - New leagues, players, rules and teams appear at their sorted position right away instead of at the end of the list until the next reload.

- [`9feb7db`](https://github.com/haus23/tipprunde-legacy/commit/9feb7db4d5bb5afaf439d57aa0d4d29b6923b4e5) - The team form reports empty fields and invalid ids in German, and editing a team further down the list scrolls the form into view.

- [`3b8e33e`](https://github.com/haus23/tipprunde-legacy/commit/3b8e33e9ee2ef0f5ff28ec379552120171aae5bc) - Validate tips against the shared result format before saving and only save tips that differ from the stored ones.

- [`2072379`](https://github.com/haus23/tipprunde-legacy/commit/207237910e63727bf511cd1566d4034d38c7cb28) - Validate match results against the shared domain schema before saving and recalculating the ranking.

- Updated dependency `@haus23/tipprunde-model` to 1.1.0.

## 0.9.1

### Patch Changes

- [`65d15b2`](https://github.com/haus23/tipprunde-legacy/commit/65d15b2889b54ae13b92fb23413e934fe4824236) - Replace the Headless UI mobile navigation with an accessible Base UI dialog.

- [`0848005`](https://github.com/haus23/tipprunde-legacy/commit/08480057783c0944bda4906e626d45a6b3a615e2) - Replace the Hinterhof selection controls with local Base UI components, including fast keyboard-driven match entry.

- [`00999a4`](https://github.com/haus23/tipprunde-legacy/commit/00999a40ef6f7983b8f62eba4bf83e22d5e4d9b6) - Prepare a semantic color token system from the existing Hinterhof palette and use dedicated tokens for dashboard teasers and overlays.

- [`24f0fa3`](https://github.com/haus23/tipprunde-legacy/commit/24f0fa3ca583f23881aa609c7d5314431e6f9ea9) - Own the brand and loading components directly in the Hinterhof and align loading states with its semantic design tokens.

- [`d5a44ea`](https://github.com/haus23/tipprunde-legacy/commit/d5a44ea1d47a2a9a8d41e2b937cd099098954f61) - Replace the shared class-name helper with `cn` and own date formatting directly in the Hinterhof as the first step toward removing ui-legacy.

- [`27678dc`](https://github.com/haus23/tipprunde-legacy/commit/27678dcdf6167ec01a14c068e3667b21359eccb5) - Replace Headless UI switches with a local, accessible native checkbox styled as a semantic toggle.

- [`b5f6837`](https://github.com/haus23/tipprunde-legacy/commit/b5f68377f20e43348629ebd1a834ba42f095f3e4) - Unify the championship, extra points, and matches views with local components and consistent focus styles.

- [`eb8c362`](https://github.com/haus23/tipprunde-legacy/commit/eb8c36208caac86e1684e57c34b6fb24ec4ae254) - Unify Hinterhof buttons around semantic variants and accessible icon actions, and migrate the match form and table to the local component.

- [`77aad4a`](https://github.com/haus23/tipprunde-legacy/commit/77aad4a199ed6c1779d37a6be58d2da35f36e298) - Introduce a shared semantic card structure and apply it to the dashboard and new-round flow.

- [`d8c1713`](https://github.com/haus23/tipprunde-legacy/commit/d8c1713ead673f289767e08af41585a987e81ec2) - Unify native form fields around shared semantic structure, states, accessibility attributes, and control styles.

- [`a0d6760`](https://github.com/haus23/tipprunde-legacy/commit/a0d676078aa9177482feaa998c38554d3bdecd43) - Upgrade Lucide through a shared workspace catalog and replace the remaining Heroicons with matching Lucide icons.

- [`74f6960`](https://github.com/haus23/tipprunde-legacy/commit/74f6960e7938b1a449bd306b62ad0648bbadb317) - Remove the obsolete ui-legacy workspace package after moving its remaining components and utilities into the Hinterhof.

## 0.9.0

### Minor Changes

- [`55b1782`](https://github.com/haus23/tipprunde-legacy/commit/55b1782adeef40f7feaa52c006f62ff49b7214bf) - Replace Firestore realtime subscriptions with atomic Firestore Lite loads and
  project successful writes directly into the local stores. Load championship
  data for its navigation independently of the active route.

### Patch Changes

- [`90724e3`](https://github.com/haus23/tipprunde-legacy/commit/90724e33bc9678765a34c1ebe5f1be5ed8736aa6) - Own the Firebase authentication integration directly in the Hinterhof and use
  local-storage persistence without the unused redirect resolver.

- [`0ca8e4d`](https://github.com/haus23/tipprunde-legacy/commit/0ca8e4dc12ad4fc88c89fb6e827fb0d425ae9e0e) - Fix re-authentication after an in-app logout by keeping the data router alive and resetting loaded application data when the authenticated app unmounts.

- [`94a187f`](https://github.com/haus23/tipprunde-legacy/commit/94a187fcba5afbe08996c7786e700bfb4098ea39) - Provide an application loading fallback while React Router resolves the initial lazy route.

- [`a53771c`](https://github.com/haus23/tipprunde-legacy/commit/a53771cfd995af63a7a970ce4010141ca032d6c4) - Load Firestore data, the authenticated application shell, and route views only
  after authentication has completed. Keep the splash-screen branding stationary
  while its loading message changes.

- [`48faef1`](https://github.com/haus23/tipprunde-legacy/commit/48faef1cdd05bfacd484e256a2029f4ce1e1520e) - Load master data at the application shell and championship data only within
  current-data routes. Keep the router mounted while championship data changes
  and surface initial Firestore subscription failures through route boundaries.

- [`ee90c98`](https://github.com/haus23/tipprunde-legacy/commit/ee90c98cc3cf00d60eb64c07703b8aa22a805e47) - Remove the obsolete shared authentication export so the Hinterhof initializes
  Firebase Auth exactly once with its local persistence configuration.
- Updated dependencies [[`a53771c`](https://github.com/haus23/tipprunde-legacy/commit/a53771cfd995af63a7a970ce4010141ca032d6c4)]:
  - ui-legacy@0.3.6

## 0.8.4

### Patch Changes

- [`164fdd8`](https://github.com/haus23/tipprunde-legacy/commit/164fdd8c29deb59da935bc836d820c7c9f40fa74) - Authorize cache invalidation with Firebase ID tokens and an explicit server-side
  UID allowlist. Report cache failures as partial successes after persisted
  changes and still complete the form workflow.
- Updated dependencies [[`7eb7406`](https://github.com/haus23/tipprunde-legacy/commit/7eb74066a5be3ba88dd7fb5ee123d72fd6f5ddaa)]:
  - @haus23/tipprunde-model@1.0.0

## 0.8.3

### Patch Changes

- [`e7f9d95`](https://github.com/haus23/tipprunde-legacy/commit/e7f9d958732b31ebc4275b4aed0583ceccd7f8e7) - Import domain models directly from the model package and keep the Firebase
  library focused on authentication and repository operations.

- [`fca49a7`](https://github.com/haus23/tipprunde-legacy/commit/fca49a7464b2a823b6bf1c8597e106a76d3faef1) - Represent championship players without ranking values until the first match is evaluated.
- Updated dependencies [[`91337da`](https://github.com/haus23/tipprunde-legacy/commit/91337dabfdd97ea623c4a65248a3d0373a857f49), [`e7f9d95`](https://github.com/haus23/tipprunde-legacy/commit/e7f9d958732b31ebc4275b4aed0583ceccd7f8e7), [`7ef44f1`](https://github.com/haus23/tipprunde-legacy/commit/7ef44f14ef12d0c9dd551998793a00b356da41c7), [`fca49a7`](https://github.com/haus23/tipprunde-legacy/commit/fca49a7464b2a823b6bf1c8597e106a76d3faef1), [`d206a63`](https://github.com/haus23/tipprunde-legacy/commit/d206a63ce21d052dde1a05509c5ad3a593eadc21)]:
  - @haus23/tipprunde-model@0.22.3
  - lib@0.6.6

## 0.8.2

### Patch Changes

- [`b739a42`](https://github.com/haus23/tipprunde-legacy/commit/b739a427f908ba1178d600f94ff96dc3d0514418) - Move the full tournament recalculation repair action to the tournament page.

- [`1c0c67f`](https://github.com/haus23/tipprunde-legacy/commit/1c0c67faed91c20d413ef546f19627c93535d1b5) - Invalidate API caches after saving master data and creating tournaments.

- [`0de95eb`](https://github.com/haus23/tipprunde-legacy/commit/0de95ebe3925749cf366811b22d1a13ebc2d2799) - Invalidate tournament caches once after complete scoring pipelines and include extra points only after publication.

- [`90f50e9`](https://github.com/haus23/tipprunde-legacy/commit/90f50e9cf7d3469e99a5f81eca6d26a5bb0be2df) - Invalidate API caches after updating tournament settings, participants, rounds, and matches.

- [`26a6592`](https://github.com/haus23/tipprunde-legacy/commit/26a6592342090176dc89c067dd40ee278ff48b7f) - Use semantic cache invalidation and propagate failed API responses to the calling UI flow.

- [`f1f5e12`](https://github.com/haus23/tipprunde-legacy/commit/f1f5e1234bcfb6166568e303ce4b4fd14514d7ea) - Calculate tournament rankings with tested shared domain logic.

- [`5b752e8`](https://github.com/haus23/tipprunde-legacy/commit/5b752e8e3a880fffec66447d02f0acc1812749c0) - Recalculate only changed match results and rank the immediately updated tips.

- [`8e5294f`](https://github.com/haus23/tipprunde-legacy/commit/8e5294fa51703dedd53adcd1724005f4ad79a183) - Use one canonical rule set model and migrate the extra questions rule reference to its plural field name.

- [`2de518d`](https://github.com/haus23/tipprunde-legacy/commit/2de518d225e93d9e65677e8ad762900dd2998349) - Recalculate affected matches and the current ranking when existing results have corrected tips.

- [`0bc82d7`](https://github.com/haus23/tipprunde-legacy/commit/0bc82d7b85a64bb3faf7d95b800eb916348eaf9b) - Keep match and tip points absent until a result has been evaluated.

- Update the shared administration library to 0.6.5.

## 0.8.1

### Patch Changes

- [`5cf78fb`](https://github.com/haus23/tipprunde-legacy/commit/5cf78fb3d829c790cb9bea7abde35626b9bfc03b) - Use the shared model package as the canonical source for championship data and allow publishing extra points from the administration UI.

- [`d4cc14f`](https://github.com/haus23/tipprunde-legacy/commit/d4cc14f32808e5b555bd160bd233d5341b5099e0) - Use one canonical match model and create new matches without placeholder ids.

- [`f5f0a5c`](https://github.com/haus23/tipprunde-legacy/commit/f5f0a5cc3fc186af8e3b11fbbf957bbc2d6a769f) - Use Member as the canonical model for the long-lived tip group membership records stored in the players collection.

- [`d4d8296`](https://github.com/haus23/tipprunde-legacy/commit/d4d8296b8d6681bca7b2111c8d66bd0316cb4ba5) - Upgrade the Firebase web SDK to version 12 and expose the internal library through package exports.

- [`e54b289`](https://github.com/haus23/tipprunde-legacy/commit/e54b289797c546d9f647fa5a37a3ca4aedb44b94) - Use one canonical round model, remove unused expansion fields, and distinguish Firestore-generated ids from explicitly assigned ids.

- [`06efb72`](https://github.com/haus23/tipprunde-legacy/commit/06efb7239315e4adec9dbb5ddb5585d1d0e1d6f8) - Use one canonical tip model and create new tips without placeholder ids.
- Updated dependency `lib` to 0.6.4.

## 0.8.0

### Minor Changes

- [`1c3b6ac`](https://github.com/haus23/tipprunde-legacy/commit/1c3b6ac1d09ae0ee1bf004cb928c335a95b915b3) - Load authentication, master data, and tournament data behind one shared splash screen before rendering the Hinterhof application.

### Patch Changes

- [`fe06cdf`](https://github.com/haus23/tipprunde-legacy/commit/fe06cdf54a836cec1f42f396fef99e92963ec577) - Update Tailwind CSS and its Vite plugin across both applications.

- [`a0882af`](https://github.com/haus23/tipprunde-legacy/commit/a0882afe3fd93530e06d63ed8b810528435c0567) - Upgrade both application builds to Vite 7 and update the related React and TypeScript path plugins.

- [`c664741`](https://github.com/haus23/tipprunde-legacy/commit/c664741d80c61377aac1611438648a2fa473e52b) - Upgrade both application builds to Vite 8, migrate their chunk configuration to Rolldown, and use native package subpath imports.
- Updated dependencies [[`1c3b6ac`](https://github.com/haus23/tipprunde-legacy/commit/1c3b6ac1d09ae0ee1bf004cb928c335a95b915b3)]:
  - ui-legacy@0.3.5

## 0.7.1

### Patch Changes

- [`028a009`](https://github.com/haus23/tipprunde-legacy/commit/028a0097f9eedcb23476f5b0175f538366525197) - Upgrade React Router to version 8.

## 0.7.0

### Minor Changes

- [`d7259be`](https://github.com/haus23/tipprunde-legacy/commit/d7259be793f5a5fccf603f46b49135501632db6f) - Replace Recoil with Zustand and centralize the Firestore realtime subscriptions.

### Patch Changes

- [`2461299`](https://github.com/haus23/tipprunde-legacy/commit/24612996d604a13634e2b7023d6d877bc41ea718) - Update the shared React UI and form dependencies in preparation for React 19.

- [`d473d81`](https://github.com/haus23/tipprunde-legacy/commit/d473d81adafbc33dba4c157085f6b6f0d18b2684) - Unify the React runtime and types across the workspace on React 19.3.
- Updated dependencies [[`2461299`](https://github.com/haus23/tipprunde-legacy/commit/24612996d604a13634e2b7023d6d877bc41ea718), [`d473d81`](https://github.com/haus23/tipprunde-legacy/commit/d473d81adafbc33dba4c157085f6b6f0d18b2684), [`2352da7`](https://github.com/haus23/tipprunde-legacy/commit/2352da7af432b125d663826772b5c78c15bc0c26)]:
  - ui-legacy@0.3.4

## 0.6.14

### Patch Changes

- [`5e25889`](https://github.com/haus23/tipprunde-legacy/commit/5e2588921378cda0de1e7e1749b4a5210496de02) - Prepare hinterhof RR6 app for upgrade to RR7.

- [`cde5faf`](https://github.com/haus23/tipprunde-legacy/commit/cde5faf7ffce9e34d9ff2eec4e529a77e61cbbf5) - Upgrade the Hinterhof SPA from React Router 6 to React Router 7.

- [`3c2c50e`](https://github.com/haus23/tipprunde-legacy/commit/3c2c50e77641a87d3700cd5390bcfa784d0366a6) - Drop obsolete direct postcss dep and update transient used version.

## 0.6.13

### Patch Changes

- [`a50d878`](https://github.com/haus23/tipprunde-legacy/commit/a50d878f40c6196cd40e7382224736316390879e) - Simplify React TypeScript configuration.
  
- [`b0bafc5`](https://github.com/haus23/tipprunde-legacy/commit/b0bafc58335b49432911414f57ff83fee75cf14b) - Use TypeScript 7 from a shared workspace catalog across the apps and packages.
- Updated dependencies [[`9b02823`](https://github.com/haus23/tipprunde-legacy/commit/9b028239f27ff45fe6ae6009793301bd1b665959)]:
  - ui-legacy@0.3.3
  - lib@0.6.3

## 0.6.12

### Patch Changes

- [`36db2fc`](https://github.com/haus23/tipprunde-legacy/commit/36db2fc5100a48fd6d7c3b159e8b500a250d6f4a) - Update Vite to 6.4.3 and the React plugin to 4.7.0 for Pages builds.

## 0.6.11

### Patch Changes

- [`73e867a`](https://github.com/haus23/tipprunde-legacy/commit/73e867a55e4cc31fba7a10df24d51db6268a6386) - Update the router and preserve the intended destination after login; use the Cloudflare Pages build system's Node.js version.

## 0.6.10

### Patch Changes

- Updated dependencies [2c1143c]
  - lib@0.6.1

## 0.6.9

### Patch Changes

- Updated dependencies [65ea31c]
  - lib@0.6.0

## 0.6.8

### Patch Changes

- Updated dependencies [2fcef32]
- Updated dependencies [224fa78]
  - lib@0.5.0

## 0.6.7

### Patch Changes

- [60bbd7d](https://github.com/haus23/tipprunde-legacy/commit/60bbd7d): Update dev deps.
- Updated dependencies [01da854]
  - lib@0.4.8

## 0.6.6

### Patch Changes

- [eab890b](https://github.com/haus23/tipprunde-legacy/commit/eab890b): Update dev deps and typings.
- [dc53a9e](https://github.com/haus23/tipprunde-legacy/commit/dc53a9e): Upgrade typescript.
- [bb96972](https://github.com/haus23/tipprunde-legacy/commit/bb96972): Update tailwindcss.
- Updated dependencies [eab890b]
- Updated dependencies [dc53a9e]
  - lib@0.4.7
  - ui-legacy@0.3.2

## 0.6.5

### Patch Changes

- [00e966a](https://github.com/haus23/tipprunde-legacy/commit/00e966a): Patch update dev deps.

## 0.6.4

### Patch Changes

- [7283142](https://github.com/haus23/tipprunde-legacy/commit/7283142): Update tailwind to release version.
- [6279752](https://github.com/haus23/tipprunde-legacy/commit/6279752): Update postcss.
- [61dcb1d](https://github.com/haus23/tipprunde-legacy/commit/61dcb1d): Update postcss.
- [7922951](https://github.com/haus23/tipprunde-legacy/commit/7922951): Update react-hot-toast.
- Updated dependencies [6279752]
  - lib@0.4.6

## 0.6.3

### Patch Changes

- [e9de33a](https://github.com/haus23/tipprunde-legacy/commit/e9de33a): Update node-version for cloudflare.
- [1db1ed2](https://github.com/haus23/tipprunde-legacy/commit/1db1ed2): Update vite and vitest.
- Updated dependencies [1db1ed2]
  - lib@0.4.5

## 0.6.2

### Patch Changes

- Updated dependencies [9b903de]
  - lib@0.4.4

## 0.6.1

### Patch Changes

- [92fa80f](https://github.com/haus23/tipprunde-legacy/commit/92fa80f): Remove default border. Works for me.
- [5f4a2e7](https://github.com/haus23/tipprunde-legacy/commit/5f4a2e7): Switch to vite plugin. And remove update tool.
- Updated dependencies [5f4a2e7]
  - ui-legacy@0.3.1
  - lib@0.4.3

## 0.6.0

### Minor Changes

- [090f17c](https://github.com/haus23/tipprunde-legacy/commit/090f17c): Upgrade tailwind via upgrade tool

### Patch Changes

- [161789d](https://github.com/haus23/tipprunde-legacy/commit/161789d): Update all minor and patch versions.
- Updated dependencies [090f17c]
- Updated dependencies [161789d]
  - ui-legacy@0.3.0
  - lib@0.4.2

## 0.5.5

### Patch Changes

- [cbc637a](https://github.com/haus23/tipprunde-legacy/commit/cbc637a): Update headlessui
- Updated dependencies [cbc637a]
  - ui-legacy@0.2.2

## 0.5.4

### Patch Changes

- [3cab400](https://github.com/haus23/tipprunde-legacy/commit/3cab400): Update vite and vitest due security issue.
- Updated dependencies [3cab400]
  - lib@0.4.1

## 0.5.3

### Patch Changes

- Updated dependencies [d2bc064]
  - lib@0.4.0

## 0.5.2

### Patch Changes

- [4dc5fa6](https://github.com/haus23/tipprunde-legacy/commit/4dc5fa6): Remove unused headlessui plugin.

## 0.5.1

### Patch Changes

- [6b32061](https://github.com/haus23/tipprunde-legacy/commit/6b32061): Deactivate and deinstall the plugin.
- Updated dependencies [77b47d5]
  - ui-legacy@0.2.1

## 0.5.0

### Minor Changes

- [9bb8b98](https://github.com/haus23/tipprunde-legacy/commit/9bb8b98): Use now the ui-legacy package.

### Patch Changes

- Updated dependencies [ddfc8d7]
  - ui-legacy@0.2.0

## 0.4.10

### Patch Changes

- [af28f0a](https://github.com/haus23/tipprunde-legacy/commit/af28f0a): Drop external tailwind configuration.

## 0.4.9

### Patch Changes

- [03635f8](https://github.com/haus23/tipprunde-legacy/commit/03635f8): Adapted cache clear code.

## 0.4.8

### Patch Changes

- [494c109](https://github.com/haus23/tipprunde-legacy/commit/494c109): Update react plugin.

## 0.4.7

### Patch Changes

- [d17d193](https://github.com/haus23/tipprunde-legacy/commit/d17d193): Update vite.

## 0.4.6

### Patch Changes

- [d278e82](https://github.com/haus23/tipprunde-legacy/commit/d278e82): Fix type and lint errors.

## 0.4.5

### Patch Changes

- Updated dependencies [1a69d5f]
- Updated dependencies [9e31639]
- Updated dependencies [f7a3eba]
  - lib@0.3.3

## 0.4.4

### Patch Changes

- Updated dependencies
  - ui@0.1.3

## 0.4.3

### Patch Changes

- [aad8df8](https://github.com/haus23/tipprunde-legacy/commit/aad8df8): Make app startable again.

## 0.4.2

### Patch Changes

- [3261864](https://github.com/haus23/tipprunde-legacy/commit/3261864): Adapt tsconfig changes.
- [a4d7772](https://github.com/haus23/tipprunde-legacy/commit/a4d7772): Extend workspace tsconfig.

## 0.4.1

### Patch Changes

- [2c7eae3](https://github.com/haus23/tipprunde-legacy/commit/2c7eae3): Migration into legacy monorepo.

## 0.4.0

### Minor Changes

- Feature: set championship as completed.

## 0.3.0

### Minor Changes

- f5eac2c: Add route for extrapoints.
- 507c580: Saving and recalculating.
- 8dbdd2f: Display current extrapoints.

## 0.2.0

### Minor Changes

- [#61](https://github.com/haus23/runde.tips/pull/61) [`e1e034b`](https://github.com/haus23/runde.tips/commit/e1e034b9655c2bbe56dc04e1fb17a59a89154d6a) Thanks [@lean-dev](https://github.com/lean-dev)! - Add double round toggle button.

- [#61](https://github.com/haus23/runde.tips/pull/61) [`5975463`](https://github.com/haus23/runde.tips/commit/59754639420b7e8e43e13feb74a26fc3b78dab09) Thanks [@lean-dev](https://github.com/lean-dev)! - Handle double round creation logic.

## 0.1.14

### Patch Changes

- Recalculate standings after editing tips or results.

## 0.1.13

### Patch Changes

- [`11884bf`](https://github.com/haus23/runde.tips/commit/11884bf9504d82e299abf7459fcde8709aa06e5d) Thanks [@haus23](https://github.com/haus23)! - Update backyard deps.

- Updated dependencies [[`6dde2cd`](https://github.com/haus23/runde.tips/commit/6dde2cd3042b8ddbc6f03df1890cce3768b1980a), [`b2a91e4`](https://github.com/haus23/runde.tips/commit/b2a91e4d2e198c91c07052467a67387ccd488a95)]:
  - ui@0.1.2
  - lib@0.3.2

## 0.1.12

### Patch Changes

- Checking whether we have a double-point round.

- Updated dependencies []:
  - lib@0.3.1

## 0.1.11

### Patch Changes

- Fix: mark pasted tips dirty.

## 0.1.10

### Patch Changes

- Fix: not respected edit-mode while saving.

## 0.1.9

### Patch Changes

- Update shortname as well while league creating.

## 0.1.8

### Patch Changes

- Updated dependencies [[`ca82b1e`](https://github.com/haus23/runde.tips/commit/ca82b1eeed449ce93d402eb70e5f792e31b9a1d5), [`895c0f0`](https://github.com/haus23/runde.tips/commit/895c0f0d34032f10d05fa59d64eda6067a834993)]:
  - lib@0.3.0

## 0.1.7

### Patch Changes

- [`2458286`](https://github.com/haus23/runde.tips/commit/2458286ab6341c46dde19ad37eb913290faec614) Thanks [@haus23](https://github.com/haus23)! - Save only edited tips.

## 0.1.6

### Patch Changes

- Update deps.

- Updated dependencies []:
  - lib@0.2.1
  - ui@0.1.1

## 0.1.5

### Patch Changes

- [#53](https://github.com/haus23/runde.tips/pull/53) [`1a55106`](https://github.com/haus23/runde.tips/commit/1a55106b93ce3878bba4c8994b0930d341947238) Thanks [@lean-dev](https://github.com/lean-dev)! - Add hidden refactor route.

- [#53](https://github.com/haus23/runde.tips/pull/53) [`040648d`](https://github.com/haus23/runde.tips/commit/040648d72c83913c70a5473e66d883dc65c1fbe9) Thanks [@lean-dev](https://github.com/lean-dev)! - Query rounds ordered by nr.

- [#53](https://github.com/haus23/runde.tips/pull/53) [`c6ed2e3`](https://github.com/haus23/runde.tips/commit/c6ed2e37c1e97b7a4eb12d3dd30b9fce67996169) Thanks [@lean-dev](https://github.com/lean-dev)! - Create rounds with generated id and the new isPublished field.

- [#53](https://github.com/haus23/runde.tips/pull/53) [`5648297`](https://github.com/haus23/runde.tips/commit/56482973c67f22b41111bfdb8c49a037aa78b247) Thanks [@lean-dev](https://github.com/lean-dev)! - Refactoring round ids.

- Updated dependencies [[`5d5e5fc`](https://github.com/haus23/runde.tips/commit/5d5e5fcfa606fba74bc218edea35afba621fbea6), [`4f53d72`](https://github.com/haus23/runde.tips/commit/4f53d72d11061fe004836f9c6432872745b90b9c)]:
  - lib@0.2.0

## 0.1.4

### Patch Changes

- [`af16ccc`](https://github.com/haus23/runde.tips/commit/af16ccc396345c02766cd602e45616bc1b1c595d) Thanks [@haus23](https://github.com/haus23)! - Small layout fix. Number field was to narrow.

- [`2b50d5d`](https://github.com/haus23/runde.tips/commit/2b50d5d420932f7dfc8546003cc7dab1edc48694) Thanks [@haus23](https://github.com/haus23)! - Not respecting edit mode. We always hav an id here.

- [`96124e8`](https://github.com/haus23/runde.tips/commit/96124e80e83af1445b4de8d32f66f9e1e1934336) Thanks [@haus23](https://github.com/haus23)! - Bugfix: inserting tips not at the top did not work in second round.

## 0.1.3

### Patch Changes

- [`5e6cb46`](https://github.com/haus23/runde.tips/commit/5e6cb46168a2c3adf1df1502975b7772e7852aef) Thanks [@haus23](https://github.com/haus23)! - Fix and validate tips. Resolves #51

## 0.1.2

### Patch Changes

- [`6199a66`](https://github.com/haus23/runde.tips/commit/6199a667e4b9067ba45a5636f9b0043fa1b5bef0) Thanks [@haus23](https://github.com/haus23)! - Increase match nr after insert. Reolves #50

## 0.1.1

### Patch Changes

- [`9d6c20c`](https://github.com/haus23/runde.tips/commit/9d6c20c4bd57838d14089a3ae49ef05a067cb44d) Thanks [@haus23](https://github.com/haus23)! - New player starts on rank 1.

## 0.1.0

### Minor Changes

- v0.1: Empty start page with no championships.

### Patch Changes

- Updated dependencies []:
  - lib@0.1.0
  - ui@0.1.0

## 0.0.36

### Patch Changes

- [#39](https://github.com/haus23/runde.tips/pull/39) [`beca2e9`](https://github.com/haus23/runde.tips/commit/beca2e92a19c7c6f33c33e8311707ed7696af778) Thanks [@lean-dev](https://github.com/lean-dev)! - Display editing results link.

- [#39](https://github.com/haus23/runde.tips/pull/39) [`bdde153`](https://github.com/haus23/runde.tips/commit/bdde15384ba3df3093b02e5c2109b15d8f02519f) Thanks [@lean-dev](https://github.com/lean-dev)! - Calculate current ranking.

- [#39](https://github.com/haus23/runde.tips/pull/39) [`1049d9e`](https://github.com/haus23/runde.tips/commit/1049d9e1631b00ebb6325cf26273a60502326097) Thanks [@lean-dev](https://github.com/lean-dev)! - Save result and calculate points.

- [#39](https://github.com/haus23/runde.tips/pull/39) [`343fa68`](https://github.com/haus23/runde.tips/commit/343fa6829fe9c81149fa269fc222da07d751f542) Thanks [@lean-dev](https://github.com/lean-dev)! - Update dev deps.

- [#39](https://github.com/haus23/runde.tips/pull/39) [`0f0d722`](https://github.com/haus23/runde.tips/commit/0f0d722f4a2975cceb74e08eeb6bdd2a5f2c07e3) Thanks [@lean-dev](https://github.com/lean-dev)! - Implement setting and saving match results.

- Updated dependencies [[`0695c24`](https://github.com/haus23/runde.tips/commit/0695c2406c5965b613605a8b15b41a5f3fbb24d1), [`694cbc8`](https://github.com/haus23/runde.tips/commit/694cbc85891bed8383279e98bd7ad33ab879163d), [`378873b`](https://github.com/haus23/runde.tips/commit/378873b98e7e03641deab8035bb36a88aad76a35), [`343fa68`](https://github.com/haus23/runde.tips/commit/343fa6829fe9c81149fa269fc222da07d751f542), [`8ab40bd`](https://github.com/haus23/runde.tips/commit/8ab40bddecd8c9d9410511f84a6f620ebdd4d744)]:
  - lib@0.0.18
  - ui@0.0.16

## 0.0.35

### Patch Changes

- [#34](https://github.com/haus23/runde.tips/pull/34) [`49cc9a1`](https://github.com/haus23/runde.tips/commit/49cc9a1d2562b15251c5a53b3042eb26f4de7a6c) Thanks [@haus23](https://github.com/haus23)! - Fix: missed to filter the matches by round.

- [#34](https://github.com/haus23/runde.tips/pull/34) [`0e015bb`](https://github.com/haus23/runde.tips/commit/0e015bb36a4355426c2b61f53a3b31578147347f) Thanks [@haus23](https://github.com/haus23)! - Allow pasting of partial tips from random position.

- [#34](https://github.com/haus23/runde.tips/pull/34) [`be49fdd`](https://github.com/haus23/runde.tips/commit/be49fdd60771a90aa39ecaa576380a52361ec4f9) Thanks [@haus23](https://github.com/haus23)! - Add matches to preloader.

- [#34](https://github.com/haus23/runde.tips/pull/34) [`eaac4c7`](https://github.com/haus23/runde.tips/commit/eaac4c711f087e06ad05f5bf3e5a2e6011bd17c9) Thanks [@haus23](https://github.com/haus23)! - Add a player select box.

- [#34](https://github.com/haus23/runde.tips/pull/34) [`4fc314b`](https://github.com/haus23/runde.tips/commit/4fc314ba11826c36d2b7860170bf7531974d2b8a) Thanks [@haus23](https://github.com/haus23)! - Allow bulk inserting tips from clipboard.

- [#34](https://github.com/haus23/runde.tips/pull/34) [`6d32175`](https://github.com/haus23/runde.tips/commit/6d3217594b2ba1a4d62f6d04b9c4696548c032af) Thanks [@haus23](https://github.com/haus23)! - Basic tip editing implemented.

- [#34](https://github.com/haus23/runde.tips/pull/34) [`514bc0f`](https://github.com/haus23/runde.tips/commit/514bc0f63923b7eb1bb83a2de51f51545c6b6584) Thanks [@haus23](https://github.com/haus23)! - Show tips nav entries if appropriate.

- Updated dependencies [[`45e36de`](https://github.com/haus23/runde.tips/commit/45e36deae741040d8dfe1d2ca77ddecbf16e9eaf), [`3681a74`](https://github.com/haus23/runde.tips/commit/3681a746f8413ace83cdfa23e6c67a7293294f4f)]:
  - ui@0.0.15

## 0.0.34

### Patch Changes

- [#31](https://github.com/haus23/runde.tips/pull/31) [`3104883`](https://github.com/haus23/runde.tips/commit/3104883560185c59960313ac3adc76580d6364ec) Thanks [@haus23](https://github.com/haus23)! - Implement displaying and editing matches.

- [#31](https://github.com/haus23/runde.tips/pull/31) [`f0656e3`](https://github.com/haus23/runde.tips/commit/f0656e3d595e7ea0511b0cbe430e2f2120f37ef5) Thanks [@haus23](https://github.com/haus23)! - Change the way to display match nr.

- [#31](https://github.com/haus23/runde.tips/pull/31) [`cbc3220`](https://github.com/haus23/runde.tips/commit/cbc32202d5dcef1bcce03e2ef235cfac34911607) Thanks [@haus23](https://github.com/haus23)! - Enable smooth scrolling globally.

- Updated dependencies [[`c39cf0e`](https://github.com/haus23/runde.tips/commit/c39cf0ee3651a2218fc63ca02e88613c2dd787bf)]:
  - ui@0.0.14

## 0.0.33

### Patch Changes

- [`221f6e7`](https://github.com/haus23/runde.tips/commit/221f6e7519c335e8ea0c2817770fb71f409ac05e) Thanks [@haus23](https://github.com/haus23)! - Implement a first basic autocomplete combobox field.

- [`7052ea9`](https://github.com/haus23/runde.tips/commit/7052ea9e55ebc45a04296753df65fc1518d5ca15) Thanks [@haus23](https://github.com/haus23)! - Fix routing and some clean-up.

- [`7241ab2`](https://github.com/haus23/runde.tips/commit/7241ab2ded9499b343c3a38a597e4cf0bba46b15) Thanks [@haus23](https://github.com/haus23)! - Restructure current-data routing.

- [`97fc71c`](https://github.com/haus23/runde.tips/commit/97fc71c4049f1412c47e71c11ed963f5aa7bafeb) Thanks [@haus23](https://github.com/haus23)! - Implement adding files.

- [`0fc01bc`](https://github.com/haus23/runde.tips/commit/0fc01bcef08df70fafe211c1e68dc47781103a6c) Thanks [@haus23](https://github.com/haus23)! - Implement matches state and hook.

- [`c544a81`](https://github.com/haus23/runde.tips/commit/c544a81a10dac11cfcdc9c323ce8065ae47466a8) Thanks [@haus23](https://github.com/haus23)! - Remove firebase dep and align workspace libs.

- [`ea3444e`](https://github.com/haus23/runde.tips/commit/ea3444e3e9eb16e30da54a613c317ee0bde1f128) Thanks [@haus23](https://github.com/haus23)! - Update deps.

- [`afa9b7f`](https://github.com/haus23/runde.tips/commit/afa9b7f82ea24f56d6dba5dff1ba0921c5e67329) Thanks [@haus23](https://github.com/haus23)! - Update tailwindcss.

- [`06448a7`](https://github.com/haus23/runde.tips/commit/06448a74e2755004b79cd964fbc16849eb0898c0) Thanks [@haus23](https://github.com/haus23)! - Align config with config package.

- [`4b15ff8`](https://github.com/haus23/runde.tips/commit/4b15ff86620e4da91fc268be03c5ab88ce5360e4) Thanks [@haus23](https://github.com/haus23)! - Fix wrong recoil key.

- Updated dependencies [[`8408edf`](https://github.com/haus23/runde.tips/commit/8408edfad1ec0519d876d94e69fd98a0d16be6d5), [`29eabb5`](https://github.com/haus23/runde.tips/commit/29eabb50ee91efc995450367b0c4a5ed062a6e24), [`aa04441`](https://github.com/haus23/runde.tips/commit/aa044413ce2131df7fb88a6a5b0b205cece651b6), [`3db88bc`](https://github.com/haus23/runde.tips/commit/3db88bc5d2e3f1fc7fdcf8bb6518bb1be9bbd88b), [`c80f48b`](https://github.com/haus23/runde.tips/commit/c80f48bc80edc4ecc595c8ade243513acd685bfb), [`ea3444e`](https://github.com/haus23/runde.tips/commit/ea3444e3e9eb16e30da54a613c317ee0bde1f128), [`e843ca9`](https://github.com/haus23/runde.tips/commit/e843ca9a12810cc7bbc9bc33de9638993d3dbcef), [`580bc4f`](https://github.com/haus23/runde.tips/commit/580bc4fc1d5ff92098be4e845b0e3f832c5eceaa)]:
  - ui@0.0.13
  - lib@0.0.17

## 0.0.32

### Patch Changes

- Update deps.

- Updated dependencies []:
  - lib@0.0.16

## 0.0.31

### Patch Changes

- [`0897a5d`](https://github.com/haus23/runde.tips/commit/0897a5d41bf9db5b7529caad9a5c25e5bb0ad478) Thanks [@haus23](https://github.com/haus23)! - Refine routing and start adding new rounds.

- [`222c8af`](https://github.com/haus23/runde.tips/commit/222c8af6d47a13535c5184419109c847d1288ce7) Thanks [@haus23](https://github.com/haus23)! - Implement adding rounds.

- [`7d5024d`](https://github.com/haus23/runde.tips/commit/7d5024d43ec6ba82dddae4ec3301db0da1b24505) Thanks [@haus23](https://github.com/haus23)! - Move navbar next to shell.

- [`4322c75`](https://github.com/haus23/runde.tips/commit/4322c7592485edff7f0f8df6e4d3f330a20d5c18) Thanks [@haus23](https://github.com/haus23)! - Update deps.

- [`26014cb`](https://github.com/haus23/runde.tips/commit/26014cb2e746c1c55a20504790c243bf61ea7579) Thanks [@haus23](https://github.com/haus23)! - Drop component tests.

- [`6807227`](https://github.com/haus23/runde.tips/commit/68072273a49f5b5f22f3936e5d5c79b2d7679cbb) Thanks [@haus23](https://github.com/haus23)! - Hide navbar items with no round created.

- Updated dependencies [[`4322c75`](https://github.com/haus23/runde.tips/commit/4322c7592485edff7f0f8df6e4d3f330a20d5c18), [`0fe2064`](https://github.com/haus23/runde.tips/commit/0fe2064003a29b98791fc83b15e8df699fa95e7a)]:
  - lib@0.0.15
  - ui@0.0.12

## 0.0.30

### Patch Changes

- [`a2b4970`](https://github.com/haus23/runde.tips/commit/a2b49701290c34720f18f26a0b41f2853baa607b) Thanks [@haus23](https://github.com/haus23)! - Add preloader and suspense fallback for current shell.

- [`0ac3f91`](https://github.com/haus23/runde.tips/commit/0ac3f91735e12822db5822ee89de2a68242a5df4) Thanks [@haus23](https://github.com/haus23)! - Returns empty array for undefined id.

- [`3878f3e`](https://github.com/haus23/runde.tips/commit/3878f3ef0a9f29e05d5d809a4ee4085c2f871b57) Thanks [@haus23](https://github.com/haus23)! - Introduce a new current-data layout shell.

- [`5bb6ea2`](https://github.com/haus23/runde.tips/commit/5bb6ea2ab0b175aeac61fb87248f29dfb5da8071) Thanks [@haus23](https://github.com/haus23)! - Renamed preloader component.

- Updated dependencies [[`5453c70`](https://github.com/haus23/runde.tips/commit/5453c70c7a3d129d0383cc0a15ca52e1bf1f9b99)]:
  - ui@0.0.11

## 0.0.29

### Patch Changes

- [#24](https://github.com/haus23/runde.tips/pull/24) [`56b4758`](https://github.com/haus23/runde.tips/commit/56b4758cbefe7f854530bcb8dfc4a60aeb628dec) Thanks [@lean-dev](https://github.com/lean-dev)! - Fix test due to move of the hook.

- [#24](https://github.com/haus23/runde.tips/pull/24) [`be9627b`](https://github.com/haus23/runde.tips/commit/be9627bd33cd6fb9fdc600108c139925cd4fd8ac) Thanks [@lean-dev](https://github.com/lean-dev)! - Add feature: adding championship players.

- [#24](https://github.com/haus23/runde.tips/pull/24) [`6549db7`](https://github.com/haus23/runde.tips/commit/6549db7fd5831d3236278ed147132ff4fc4434e7) Thanks [@lean-dev](https://github.com/lean-dev)! - Move current-championship to new current-data folder

- [#24](https://github.com/haus23/runde.tips/pull/24) [`22cc668`](https://github.com/haus23/runde.tips/commit/22cc668cfd215d9af5c9be89ec2b6da314135e48) Thanks [@lean-dev](https://github.com/lean-dev)! - Navigate to championship view after creating one.

- Updated dependencies [[`066d732`](https://github.com/haus23/runde.tips/commit/066d732167d04371e4d400d5aa97a545a9636ac7), [`d608978`](https://github.com/haus23/runde.tips/commit/d60897850b9d9b6d50a1464c7f9e37ef1b049536), [`d87564c`](https://github.com/haus23/runde.tips/commit/d87564c80ec92cf60f66764514a97481c763ffc8)]:
  - ui@0.0.10
  - lib@0.0.14

## 0.0.28

### Patch Changes

- 9900ce0: Simplify nav. No need for extra championship players view.
- c47aeba: Implement workflow publishing a championship
- Updated dependencies [ade137d]
- Updated dependencies [d4b112a]
  - ui@0.0.9

## 0.0.27

### Patch Changes

- e9f8f9b: Temporary fix for unused var.
- 9e8f339: Fix path typings.
- d004430: Remove any type. Simplify code in usages.
- 0966dea: Delete unused components.
- c26e1e1: Eliminate non-null assertions.
- 59a985c: Eliminate banned empty object. And fix wrong usage in custom button.
- fc4f41c: Add missing hook dep.
- Updated dependencies [dbd386c]
  - lib@0.0.13

## 0.0.26

### Patch Changes

- f280d44: Add linting.

## 0.0.25

### Patch Changes

- Create first workflow: create first championship.

## 0.0.24

### Patch Changes

- Rename domain to master-data.
- Move firestore related code to lib.
- Singularize state in folder name.
- Move remaining models to lib package.
- Updated dependencies
- Updated dependencies
  - lib@0.0.12

## 0.0.23

### Patch Changes

- Update deps.
- Updated dependencies
  - ui@0.0.8

## 0.0.22

### Patch Changes

- Mark dashboard link exact. Resolves #6
- Refactor master-data routes. Add championships, drop users.
- Add state for current championship
- Refactor current data routes.

## 0.0.21

### Patch Changes

- Final auth solution ;-)
- Add very early auth gate in app and manage auth state there as well.
- Drop jotai again and stay with recoil.
- Simplify user profile.
- Updated dependencies
  - lib@0.0.11

## 0.0.20

### Patch Changes

- Navigate to login after logout.

## 0.0.19

### Patch Changes

- Rename to app-shell and simplify. Handle auth via loader function.
- Import shareable tailwind config.
- Refactor authentication and user profile.
- Rename layout to app-shell
- Create new auth-hook free login page. Changed routing as well.
- Updated dependencies
- Updated dependencies
  - lib@0.0.10

## 0.0.18

### Patch Changes

- Make notify function awaitable.
- Move championship model to lib.

## 0.0.17

### Patch Changes

- Fix for issue #8: crash if no user profile for firebase user.

## 0.0.16

### Patch Changes

- Change wording: ruleset -> rules
- Updated dependencies
  - lib@0.0.9

## 0.0.15

### Patch Changes

- Refactor rules to lib package usage.

## 0.0.14

### Patch Changes

- Add lib package dependency.
- Updated dependencies
  - lib@0.0.8

## 0.0.13

### Patch Changes

- Remove test setup.
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
  - lib@0.0.7

## 0.0.12

### Patch Changes

- Simplify select-field with default prop values.
- Updated dependencies
  - ui@0.0.7

## 0.0.11

### Patch Changes

- Updated dependencies
  - ui@0.0.6

## 0.0.10

### Patch Changes

- Updated dependencies
  - ui@0.0.5

## 0.0.9

### Patch Changes

- Create a new streamlined multi-purpose select-field
- Updated dependencies
  - ui@0.0.4

## 0.0.8

### Patch Changes

- Updated dependencies
  - ui@0.0.3

## 0.0.7

### Patch Changes

- Simplify rule names.
  - ui@0.0.2

## 0.0.6

### Patch Changes

- Updated dependencies
  - ui@0.0.2

## 0.0.5

### Patch Changes

- Updated dependencies
  - ui@0.0.1

## 0.0.4

### Patch Changes

- Adjust tailwind config to parse ui lib as well.

## 0.0.3

### Patch Changes

- Drop backyard splashscreen.
- Add ui package to backyard.
- Use the ui lib splashscreen.

## 0.0.2

### Patch Changes

- Fix module extensions.

## 0.0.1

### Patch Changes

- Initial monorepo release
