# VirtualSky

Browser-based planetarium, assembled from the latest source of
[slowe/VirtualSky](https://github.com/slowe/VirtualSky)
(commit `271c801d6504d1c478bc0c64dce4938399749c69`, 2023-10-31; v0.7.7).
The project has no build system; this folder contains only the runtime
files (minified scripts, star/constellation/planet data, language files,
and the local city-search data under `geo/cities/`).

Default observing site is Chongqing (29.56 N, 106.55 E), stereographic
projection, constellation lines and ground shown. Place search uses the
bundled static city files; no external network requests are made.

Author: Stuart Lowe, initially developed at Las Cumbres Observatory
Global Telescope. Provided freely for educational and non-profit use;
no standard open-source licence file is included upstream.
