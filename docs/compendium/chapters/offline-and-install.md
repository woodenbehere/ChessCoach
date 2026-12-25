---
title: Offline and installing
summary: The service worker that keeps the app working with no signal and picks up new versions, and the install button.
---
The app is a **progressive web app**: after the first visit it works offline, and it can be installed to the home screen, where it opens full-screen with its own icon.

## The service worker

[[sw.js]] runs in the background, between the page and the network:

| When | What it does |
|---|---|
| **Install** (first visit, or a new version) | Saves the page, manifest and four icons in a cache named after `VERSION` |
| **Activate** | Deletes caches with any other name, so an old version doesn't linger |
| **Page loads** | **Network first**: fetch the page, save a fresh copy; with no signal, use the saved one |
| **Everything else** (icons, manifest) | **Cache first**: use the saved copy, fetch only if it's missing |
| Requests under `compendium/` | Left alone: this compendium has its own service worker |

Network first for the page means an update appears on the next visit when online. The icons and manifest come from the cache, so a change to one of them only reaches phones when `VERSION` changes, which every release does ([[tools/version.mjs]]).

The page registers the worker in [[app/0420-offline-and-install.js]], once it has loaded, and not when opened straight from a file (`file:`), where service workers can't run.

## Installing

[[manifest.json]] gives the name ("Chess Game Coach", "Chess Coach" under the icon), the colours, `display: standalone` (no browser bar) and the icons, including a **maskable** one that Android can crop to its own shape.

On Android browsers that support it, the browser fires `beforeinstallprompt` when the app can be installed. The app keeps that event and shows **⬇ Install app** under the title; tapping it shows the browser's install prompt. The button hides again once the prompt is used or the app is installed. On an iPhone there is no such event: Share › Add to Home Screen does the same, using the `apple-touch-icon` and the `apple-mobile-web-app` tags in the page's head.
