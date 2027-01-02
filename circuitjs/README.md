# CircuitJS1

Electronic circuit simulator in the browser, built from the latest source of
[pfalstad/circuitjs1](https://github.com/pfalstad/circuitjs1)
(commit `3e80ff794acaaddbbf728dd38086cbb526b46f57`, 2026-12-29, "5.1.0ts").

Build: `cd ts && npm install && npm run build` (Vite, `base: './'`, so the
folder works under any sub-path). `index.html` is a copy of the built
`circuitjs.html` entry; `mobile.html` is the touch UI.

Licensed under the GNU General Public License, version 2 or later;
see `LICENSE-GPL-2.0.txt`.

Local adjustments to the built entry pages: the Dropbox drop-ins script
(third-party request, upstream app key) was removed, so Dropbox
import/export is disabled; the web-app manifest link was corrected from
the absolute `/circuit/manifest.json` to the relative built manifest.

Language: Simplified Chinese and English only (other locale files removed,
language menu trimmed accordingly); the UI defaults to Simplified Chinese
unless `?lang=en` or a previously stored language choice says otherwise.
