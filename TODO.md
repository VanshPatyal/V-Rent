# TODO — Fix catalog.js (root + frontend)

## Catalog Vehicle & Script Fixes
- [x] 1. Fix root `catalog.js`:
  - [x] 1a. Move `const state` above `initializeQueryState()` (eliminate TDZ fragility)
  - [x] 1b. Add `ASSET_CACHE_BUST` and append `?v=` cache-busting to vehicle image URLs in `renderVehicleCards`
  - [x] 1c. Use the computed `successMessage` variable in `submitBooking` instead of hardcoded string
  - [x] 1d. Add optional-chaining guard on `event.target.closest` in the `main` click handler
  - [x] 1e. Normalize stray indentation (cosmetic)
- [x] 2. Overwrite `frontend/catalog.js` with the fixed root version (adds logout, booking-status popup, local `.avif` images)
- [x] 3. Bump cache version in `frontend/catalog.html` script tag to `catalog.js?v=20260218d`

## Follow-up
- [x] 4. Run `node --check` on both JS files to verify no syntax errors
