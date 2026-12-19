# Hertz to Pitch

Know the note behind any frequency — to the cent. Type in hertz, see the exact note and how far off it is.

Features: live note readout with cents-deviation meter, 88-key selectable piano strip, microphone tuner (YIN pitch estimation), struck-note playback (Web Audio API), sharp/flat notation toggle, adjustable A4 reference (default 440 Hz), theme toggle (light/dark), shareable `#hz=…` URLs, copy of the note name for DAWs.

## Use

Open `index.html` in any modern browser. That's it.

## Develop

The app is deliberately boring: `index.html` inline CSS + ES module JS. No install step, no bundler, no framework. The Worker deploy uses a tiny build step that copies the root file into `dist/`.

```sh
npm run build        # copy index.html -> dist/index.html (+ .sha256)
npm run smoke:dist   # build + sanity checks
```

## Deploy (Cloudflare Workers)

Served as an assets-only Worker — no Worker script, static files served from the edge:

```sh
npm run deploy       # build + npx wrangler deploy
```

`wrangler.toml` binds `[assets]` to `./dist` and routes `pitch.mikaelvesavuori.se` as a custom domain (Cloudflare provisions the certificate on deploy). Delete the `routes` block to fall back to `<name>.<account>.workers.dev`. Note: the Worker is named `hertz` — renaming it only changes the workers.dev URL, not the app.

Requires `npx wrangler` (fetched on demand, as usual) and a logged-in Wrangler session (`npx wrangler whoami`).
