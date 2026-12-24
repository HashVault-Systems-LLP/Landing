# The sky: moving clouds and stills

`public/clouds/*` are our own renders, not stock. `sky.html` draws the clouds, `film.mjs` films them,
`encode.mjs` writes the site's files. You need Chrome, a graphics card and ffmpeg (`FFMPEG=<path>`).

1. In a work folder, film each clip (17 seconds, about 3 minutes each):
   - `node scripts/clouds/film.mjs dawn.mkv 4601 24 'film(1600,900,{m:0,hor:-.06,seed:13.1,pass:2},0,408,24)'`
   - `node scripts/clouds/film.mjs dusk.mkv 4602 24 'film(1600,900,{m:1,hor:0,seed:2,pass:2},0,408,24)'`
   - phones: `dawn-sm.mkv` at 720 × 1280 with `hor:-.03,lx:.24`, `dusk-sm.mkv` with the dusk settings and `lx:.24`.
2. The stills are frame 72, where the loop starts: the same commands ending in `.png`, at 2400 × 1350
   (phones 900 × 1600), `pass:8`, frames `72,73`.
3. `node scripts/clouds/encode.mjs . <work folder>` writes everything. Add `stills` for the pictures only.
4. Delete the work folder.
