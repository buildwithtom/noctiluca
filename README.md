# Noctiluca

*A field of living light.* A small nocturnal observatory: explore an artificial colony of bioluminescent fireflies in a procedurally painted meadow.

## Run locally

No dependencies or build step. Run `npm run dev` (requires Python 3) and visit http://localhost:4173. Opening the HTML directly is not supported because the app uses ES modules.

## Explore

- **Lure:** move your mouse or touch the field to attract nearby fireflies.
- **Scatter:** gently disperse the colony.
- **Catch:** tap or hold to collect nearby lights; release your jar whenever you want.
- **Listen:** optionally enable the microphone to make sound influence movement and glow. The input is analyzed locally; it is not recorded, transmitted or played back. Requires HTTPS or localhost and browser permission.
- **Field:** adjust colony size and breeze, or reset the habitat.
- **Pause:** stop motion; Space also toggles pause when focus is outside controls. The field starts paused if reduced motion is preferred.

Built with native Canvas 2D, CSS, JavaScript modules and the Web Audio API. No external assets, fonts, analytics, accounts or backend. The fireflies are an artistic simulation rather than a biological model.

## Tests

`npm test` runs the Node test suite for capture, release, population, motion and resizing.

## Deploy

Serve this directory on any static web host (Cloudflare Pages, GitHub Pages, etc.). No build command or environment variables required; publish the repository root. Use HTTPS for microphone access.
