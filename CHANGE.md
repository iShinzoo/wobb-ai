# Assignment — Change Log & README

## Starting Point

The starter project already shipped with the core scaffolding:

- **Search / Dashboard** — `SearchPage.tsx` with platform filtering and a profile list, backed by `dataHelpers.ts`.
- **Profile Details** — `ProfileDetailPage.tsx` loading and rendering a selected profile.
- **Routing** — `react-router` wiring in `App.tsx` for home and profile-detail routes.
- **Sample data** — JSON fixtures under `src/assets/data/search` and `src/assets/data/profiles`.

Everything below documents what was changed, added, or fixed on top of that base.

---

## What Changed

### 1. Shortlist ("Add to List") feature — completed
The original add-to-list flow was unfinished. It now:
- Adds a profile to a shortlist
- Prevents duplicate entries
- Displays selected profiles in a dedicated panel (`SelectedProfilesPanel.tsx`)
- Supports removal
- Persists across page refreshes via browser storage
- Uses a single **toggle button** (`+` to add, `×` to remove) instead of separate controls

State moved out of ad-hoc component state into a dedicated `selectedProfilesStore.ts` (Zustand), which is now the single source of truth for shortlist data. The store's `removeProfile` signature was updated to `(username, platform)` to correctly disambiguate profiles across platforms.

### 2. Search crash fix
The search filter assumed every profile record had valid `username`/`fullname` strings. Malformed records caused `.includes()` to be called on `undefined`, crashing the search. `dataHelpers.ts` now normalizes the query and guards against non-string fields before filtering. A regression test (`dataHelpers.test.ts`) locks this behavior in.

### 3. Profile loading fix (missing detail files)
Only 6 profiles had dedicated detail JSON files, while search data across Instagram/YouTube/TikTok referenced many more. Clicking any profile without a detail file failed with "Could not find profile in local dataset."

`profileLoader.ts` now uses a two-tier lookup:
1. Try the dedicated detail file first (richer metadata).
2. If missing, search across all platform search-data files for a matching username and convert that record into the profile-detail shape.

### 4. Navigation context fix
The "back to search" link always returned to the Instagram tab regardless of where the user came from. `SearchPage.tsx` now reads `?platform=` from the URL on load, and the back link on `ProfileDetailPage.tsx` passes the originating platform back (`/?platform=youtube`, etc.), so users return to the correct tab.

### 5. YouTube data normalization + image fallback
Some YouTube records (e.g. child-focused channels) had no `username` field, only `handle` or `custom_name`, which broke display and navigation. `dataHelpers.ts` and `profileLoader.ts` now fall back to `handle`/`custom_name` when `username` is absent. Broken profile images (in both card and detail views) now fall back to a generated DiceBear avatar instead of a broken image icon.

### 6. Visual redesign (two passes)

### 7. Test coverage
Added focused regression tests for the shortlist store and the search/filter logic using Vitest + jsdom. All builds and test runs were verified after each change (`npm run build`, `npm test`).

---

## Libraries Added

| Library | Purpose |
|---|---|
| `zustand` | Lightweight global state store for the shortlist |
| `vitest` (dev) | Test runner |
| `jsdom` (dev) | DOM environment for tests |
| `@shadcn/ui` | Component primitives (early redesign pass) |
| `lucide-react` | Icon set (toggle add/remove icons, UI icons) |
| `framer-motion` | Entrance/hover animations |
| `clsx` | Conditional className composition |
| `tailwind-merge` | Safe merging of Tailwind class strings |

> Note: several installs required `--legacy-peer-deps` due to peer-dependency conflicts with the existing toolchain — see Trade-offs.

---

## Assumptions Made

- Profiles present in search data but lacking a dedicated detail JSON are acceptable to render using a **converted search-record shape**, even though this yields less rich metadata than a true detail file.
- Missing `username` fields can be safely substituted with `handle` or `custom_name` as a stable identifier/display value.
- A generated placeholder avatar (DiceBear, seeded by username) is an acceptable stand-in for genuinely broken/missing image URLs, rather than sourcing real replacement images.
- Client-side persistence (browser storage) is sufficient for the shortlist — no backend/user-account persistence was assumed to be in scope.
- Since no final visual spec was provided, the design direction (dark theme, solid colors, bold borders) was chosen iteratively and is treated as a reasonable default rather than a fixed requirement.

---

## Trade-offs

- **Fallback profile data is thinner**: profiles resolved via the search-data fallback path don't have the same depth of fields as the 6 profiles with dedicated detail files (e.g. richer bios/stats may be missing or estimated).
- **Generated avatars aren't "real" fallbacks**: DiceBear avatars fix the broken-image UX but don't represent the actual creator.
- **No server-side sync**: the shortlist only persists per-browser via local storage; it won't follow a user across devices.
- **Peer-dependency friction**: some packages needed `--legacy-peer-deps`, indicating version mismatches in the dependency tree that were bypassed rather than resolved.
- **Design churn**: two redesign passes were done in response to iteration, meaning some of the first pass's gradient/shadcn work was superseded — a bit of extra weight (e.g. `framer-motion`, `@shadcn/ui`) may now be under-used relative to the final flat/dark design.
- **Test coverage is targeted, not comprehensive**: tests cover the shortlist store and the search-filter crash fix specifically, not full end-to-end coverage of navigation, loading fallback, or the redesigned UI.

---
