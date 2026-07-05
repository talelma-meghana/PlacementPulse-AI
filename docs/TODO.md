# TODO

## Non-blocking Improvements

### Frontend bundle size warning

Problem: `npm run build` succeeds, but Vite warns that the JavaScript bundle is larger than 500 kB after minification.

Reason: The MVP includes charting libraries and export logic in the main bundle.

Suggested Fix: Add route-level lazy loading with `React.lazy` and split analytics/export-heavy modules into separate chunks.

Files Affected:

- `frontend/src/App.jsx`
- `frontend/src/pages/Analytics.jsx`
- `frontend/src/services/exporters.js`
