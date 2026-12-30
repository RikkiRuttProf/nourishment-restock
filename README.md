# Unit Nourishment Restock (bundled build)

Everything the app needs now ships with it. The browser loads nothing from outside sites.

## What changed from the May version
- React 18.3.1 and SheetJS are stored in `vendor/` instead of loaded from unpkg.com and cdn.sheetjs.com.
- SheetJS is upgraded from 0.20.0 to 0.20.3. Versions before 0.20.2 are affected by CVE-2024-22363.
- The app code is compiled ahead of time (`app.js`), so the in-browser Babel compiler is gone.
- A Content-Security-Policy in `index.html` limits the app to its own files, Microsoft sign-in and Microsoft Graph.
- The service worker caches only the app's own files, never responses from other sites (important once Microsoft Graph is added). The cache name is bumped to `unr-v4` so installed devices update.

Screens, saved counts and Excel exports match the May version exactly.

## Before uploading: add SheetJS 0.20.3
This package does not include `vendor/xlsx.full.min.js`, because SheetJS publishes the fixed version only on its own site. Download it from
https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js
and save it into the `vendor/` folder under that exact name. The app won't export Excel files or work offline without it.

## Deploy
Upload everything in this folder (keep the `vendor/` folder) to the host, replacing the old files. On GitHub Pages: repository > Add file > Upload files, then drag in the folder contents.

## Edit the app later
1. Edit `src/app.jsx` (screens and logic) or `src/storage.js`.
2. Run `npm install esbuild@0.24.2`, then `node build.mjs`, to regenerate `app.js`.
3. In `sw.js`, change `CACHE_NAME` (for example to `unr-v5`) so iPads pick up the change.

## When Microsoft sign-in is added
Put the MSAL library in `vendor/` too. The security policy already allows login.microsoftonline.com and graph.microsoft.com. If IT asks for SharePoint downloads, add the tenant's `*.sharepoint.com` address to `connect-src`.
