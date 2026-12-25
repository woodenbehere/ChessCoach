---
title: The service worker
summary: Works offline after the first visit, picks up new versions, and leaves the compendium alone.
---
See [[offline-and-install|Offline and installing]].

@@ ^
**`VERSION`** is the app's version, and the one place it's written: [[tools/version.mjs]] raises it and the build copies the number into the footer. `CACHE_VERSION` is the cache's name, the same string, so a new version means a new cache. **`ASSETS`** are the files saved on first visit: the page (as `./` and `./index.html`), the manifest and the four icons.

@@ "self.addEventListener('install'"
**Install**: save the assets, and take over at once (`skipWaiting`) rather than waiting for every open copy of the app to close.

@@ "self.addEventListener('activate'"
**Activate**: delete every cache whose name isn't this version's, and start handling the open pages (`clients.claim`).

@@ "self.addEventListener('fetch'"
**Every request:**

- Anything but a GET passes straight through.
- Anything under `compendium/` is left alone: this compendium has its own service worker, and without this line the app's would save a compendium page as the app's offline copy.
- **The page** (a navigation): network first, saving a fresh copy as `./index.html` each time; with no connection, the saved copy.
- **Everything else**: the saved copy if there is one, otherwise the network. The icons and manifest are only refreshed when the version, and so the cache, changes.
