---
title: The page template
summary: The page the app is built into: head tags for installing, the board's frame, controls, panels, the game summary, and the footer.
shots: 390-dark-1-home 390-dark-5-summary
---
The build puts the joined stylesheet at `/*@@CSS@@*/`, the joined script at `/*@@JS@@*/`, and the version wherever `@@VERSION@@` appears. Everything the script fills in starts empty here.

@@ ^
**The head.** The viewport, with `viewport-fit=cover` so the page can use the whole screen on phones with a notch (the body pads itself with the safe-area insets). The title and description, the theme colour, the manifest and icons, and the tags that let an iPhone add it to the home screen as an app ("Chess Coach").

@@ "<header>"
**The header**: the game's title line, the event details, and the **⬇ Install app** button, hidden until the browser offers to install ([[app/0420-offline-and-install.js]]).

@@ "<div class="wrap">"
**The board column**: the top player line, the board (`#board`, filled by [[renderBoard]]), the bottom player line, the five control buttons and the move slider (0 to 58).

@@ "<!-- RIGHT: commentary -->"
**The commentary column**: the better-line bar (hidden until a line is explored), the coaching panel (`#coach`, filled by [[renderCoach]]), and the panel with the **Moves** and **Game summary** tabs.

@@ "<div id="paneSummary""
**The game summary**: the one piece of coaching written in the page rather than in [[NOTES]]: the short version, the turning points, and lessons for Black and White. Under the panels, a note that the commentary is hand-written, not an engine's.

@@ "<footer>"
**The footer**: Parden Web Apps, the email link, the Venmo donate link, and the version. Then a message for when JavaScript is off.

@@ "<script>"
**The error catcher.** A tiny script of its own, before the app's, that puts "Something went wrong loading the board" and the error into the coaching panel if any script error happens, so a broken release doesn't just show a blank page. It listens for every error on the page, not only the app's.

@@ "/*@@JS@@*/"
Where the app's script goes.
