---
title: The build
summary: Joins src/ into index.html, minified, or checks that index.html is up to date.
---
See [[build-and-tools|The build and the tools]].

@@ ^
The comment lists what goes in and how to run it: plain, `--dev` (unminified), `--check` (for CI), `--out=FILE`. (The template's `--copies` option, for standalone and PIN-free copies, was taken out: this app has neither.)

@@ "export function numbered("
**`numbered(dir, ext)`**: every `NNNN-name` file under a folder and its subfolders, sorted by number. Two files with the same number would make the order ambiguous, so that's an error. **`jsFiles`** and **`cssFiles`** use it.

@@ "export function version("
**`version()`** reads the version from `VERSION = "chess-coach-vN"` in `sw.js`. **`sources()`** reads the template, joins the stylesheets and the scripts, and puts the version in wherever `@@VERSION@@` appears.

@@ "async function esbuild()"
**Minifying.** `esbuild()` finds the esbuild package (installed for the project, or wherever the environment keeps it). **`minify(js, css)`** removes spaces, line breaks and comments, and shortens syntax, but keeps every name, so the console can still reach the app's functions. The script is wrapped in an arrow function only while esbuild works on it (so it's treated as one block of code) and unwrapped afterwards, so the names stay global as before. A space Prettier adds after a custom property's colon (`--bg: #fff`) means nothing, and is dropped. Without esbuild, it writes the page unminified rather than failing.

@@ "export const page ="
**`page(S, js, css)`**: the template with the stylesheet and script put in.

@@ "async function main("
**`main()`**: with `--check`, builds in memory and compares with `index.html` (accepting either the minified or the `--dev` form), exiting with an error if they differ. Otherwise writes `index.html` and reports its size and version.
