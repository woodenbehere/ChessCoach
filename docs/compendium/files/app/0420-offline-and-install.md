---
title: Offline and install
summary: Registers the service worker, and shows ⬇ Install app when the browser offers to install.
---
The chapter [[offline-and-install|Offline and installing]] explains both.

@@ ^
Registers [[sw.js]] once the page has loaded, so it doesn't slow the first draw. Not when opened from a file (`file:`), where service workers can't run; a failure is ignored, since the app works without one.

@@ deferredPrompt
When the browser says the app can be installed, the event is kept (and the browser's own banner suppressed) and the **⬇ Install app** button appears.

@@ "installBtn.onclick = async () => {"
Tapping it shows the browser's install prompt, waits for the answer, and hides the button whatever the answer was (the event can only be used once).

@@ "window.addEventListener('appinstalled', () => {"
Hides the button once the app is installed, however it was installed.
