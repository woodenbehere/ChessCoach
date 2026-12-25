---
title: The smoke test
summary: Walks through the app in headless Chrome at three widths, light and dark, and fails on any error.
---
See [[build-and-tools|The build and the tools]].

@@ ^
Finds Playwright (which drives a browser from code) and Chrome, and makes a folder for the screenshots.

@@ "const server"
A tiny web server for the project folder, on a free port, so the page loads as it does on GitHub Pages, service worker and all.

@@ "for (const width of"
For each width (344, 390, 884) and each theme (light, dark), in a fresh browser with Google Fonts blocked (the test machine may not reach them):

- Any script error, or error in the console, is a problem. `step()` runs one part of the walk and notes it as a problem if it fails, so one failure doesn't hide the rest.
- **A PIN screen**, if the page has one, is filled in; this app has none, so it's skipped.
- **The footer** must show the version from `sw.js`.
- **The board** must have 64 squares, all the same height.
- **Step 24 moves** to 12...axb5: the panel must show it, and the squares must still be equal.
- **Show on board** must open the better-line bar, and one step must reach 13. Qc2.
- **Back to the game, then the end**: the last move must be 29...Bg2#, with a square marked in check.
- **Flip** must put Black at the top; the **Game summary** tab must open.
- **Landscape** (on the 884 light run only): at 915 × 412, with the page scrolled so the board column sticks, the slider must be on screen and the squares equal.

Each step saves a screenshot; these are the ones in this book.

@@ "await browser.close()"
Any problems are listed and the test fails; otherwise it reports how many runs passed.
